#!/usr/bin/env python3
"""
Image Scraper for miraclestonex.in
This script uses multiple methods to extract all images from the website:
1. BeautifulSoup for static content
2. Selenium for dynamic content
3. Requests for direct image downloads
"""

import os
import requests
from bs4 import BeautifulSoup
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from urllib.parse import urljoin, urlparse
import time
import re
from pathlib import Path
import logging

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class ImageScraper:
    def __init__(self, base_url="https://miraclestonex.in/", output_dir="miraclestonex_images"):
        self.base_url = base_url
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(exist_ok=True)
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        })
        self.downloaded_images = set()
        
    def setup_selenium_driver(self):
        """Setup Chrome driver with appropriate options"""
        chrome_options = Options()
        chrome_options.add_argument('--headless')
        chrome_options.add_argument('--no-sandbox')
        chrome_options.add_argument('--disable-dev-shm-usage')
        chrome_options.add_argument('--disable-gpu')
        chrome_options.add_argument('--window-size=1920,1080')
        chrome_options.add_argument('--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36')
        
        try:
            driver = webdriver.Chrome(options=chrome_options)
            return driver
        except Exception as e:
            logger.error(f"Failed to setup Chrome driver: {e}")
            return None
    
    def get_page_content_selenium(self, url):
        """Get page content using Selenium for dynamic content"""
        driver = self.setup_selenium_driver()
        if not driver:
            return None
            
        try:
            driver.get(url)
            # Wait for page to load
            WebDriverWait(driver, 10).until(
                EC.presence_of_element_located((By.TAG_NAME, "body"))
            )
            
            # Scroll to load lazy-loaded images
            driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
            time.sleep(2)
            
            # Get all image elements
            images = driver.find_elements(By.TAG_NAME, "img")
            image_urls = []
            
            for img in images:
                src = img.get_attribute("src")
                data_src = img.get_attribute("data-src")
                data_lazy = img.get_attribute("data-lazy")
                
                for attr in [src, data_src, data_lazy]:
                    if attr and self.is_valid_image_url(attr):
                        full_url = urljoin(url, attr)
                        image_urls.append(full_url)
            
            # Also check for background images in CSS
            elements = driver.find_elements(By.XPATH, "//*[@style]")
            for element in elements:
                style = element.get_attribute("style")
                bg_images = re.findall(r'background-image:\s*url\(["\']?([^"\']+)["\']?\)', style)
                for bg_img in bg_images:
                    if self.is_valid_image_url(bg_img):
                        full_url = urljoin(url, bg_img)
                        image_urls.append(full_url)
            
            return list(set(image_urls))  # Remove duplicates
            
        except Exception as e:
            logger.error(f"Error getting page content with Selenium: {e}")
            return []
        finally:
            driver.quit()
    
    def get_page_content_requests(self, url):
        """Get page content using requests and BeautifulSoup"""
        try:
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            soup = BeautifulSoup(response.content, 'html.parser')
            
            image_urls = []
            
            # Find all img tags
            for img in soup.find_all('img'):
                for attr in ['src', 'data-src', 'data-lazy', 'data-original']:
                    if img.get(attr):
                        full_url = urljoin(url, img[attr])
                        if self.is_valid_image_url(full_url):
                            image_urls.append(full_url)
            
            # Find background images in style attributes
            for element in soup.find_all(attrs={"style": True}):
                style = element.get('style', '')
                bg_images = re.findall(r'background-image:\s*url\(["\']?([^"\']+)["\']?\)', style)
                for bg_img in bg_images:
                    full_url = urljoin(url, bg_img)
                    if self.is_valid_image_url(full_url):
                        image_urls.append(full_url)
            
            # Find images in CSS files
            for link in soup.find_all('link', rel='stylesheet'):
                css_url = urljoin(url, link.get('href', ''))
                css_images = self.extract_images_from_css(css_url)
                image_urls.extend(css_images)
            
            return list(set(image_urls))  # Remove duplicates
            
        except Exception as e:
            logger.error(f"Error getting page content with requests: {e}")
            return []
    
    def extract_images_from_css(self, css_url):
        """Extract image URLs from CSS files"""
        try:
            response = self.session.get(css_url, timeout=10)
            response.raise_for_status()
            css_content = response.text
            
            # Find all url() references in CSS
            urls = re.findall(r'url\(["\']?([^"\']+)["\']?\)', css_content)
            image_urls = []
            
            for url in urls:
                full_url = urljoin(css_url, url)
                if self.is_valid_image_url(full_url):
                    image_urls.append(full_url)
            
            return image_urls
            
        except Exception as e:
            logger.error(f"Error extracting images from CSS {css_url}: {e}")
            return []
    
    def is_valid_image_url(self, url):
        """Check if URL is a valid image"""
        if not url:
            return False
        
        # Check if URL has image extension
        image_extensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg', '.ico']
        parsed_url = urlparse(url)
        path = parsed_url.path.lower()
        
        # Check file extension
        if any(path.endswith(ext) for ext in image_extensions):
            return True
        
        # Check if URL contains image-related keywords
        image_keywords = ['image', 'img', 'photo', 'picture', 'gallery']
        if any(keyword in url.lower() for keyword in image_keywords):
            return True
        
        return False
    
    def download_image(self, url, filename):
        """Download a single image"""
        try:
            response = self.session.get(url, timeout=30, stream=True)
            response.raise_for_status()
            
            # Check if it's actually an image
            content_type = response.headers.get('content-type', '').lower()
            if not any(img_type in content_type for img_type in ['image/', 'application/octet-stream']):
                logger.warning(f"URL {url} doesn't appear to be an image (content-type: {content_type})")
                return False
            
            filepath = self.output_dir / filename
            
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    f.write(chunk)
            
            logger.info(f"Downloaded: {filename}")
            return True
            
        except Exception as e:
            logger.error(f"Failed to download {url}: {e}")
            return False
    
    def get_filename_from_url(self, url, index):
        """Generate filename from URL"""
        parsed_url = urlparse(url)
        path = parsed_url.path
        
        # Extract filename from path
        filename = os.path.basename(path)
        
        # If no filename, generate one
        if not filename or '.' not in filename:
            # Try to get extension from content-type or default to jpg
            ext = '.jpg'
            if '.' in path:
                ext = os.path.splitext(path)[1]
            filename = f"image_{index:03d}{ext}"
        
        # Clean filename
        filename = re.sub(r'[^\w\-_\.]', '_', filename)
        
        # Ensure unique filename
        base, ext = os.path.splitext(filename)
        counter = 1
        original_filename = filename
        while (self.output_dir / filename).exists():
            filename = f"{base}_{counter}{ext}"
            counter += 1
        
        return filename
    
    def scrape_all_images(self):
        """Main method to scrape all images from the website"""
        logger.info(f"Starting image scraping from {self.base_url}")
        
        # Get images using both methods
        logger.info("Extracting images using requests + BeautifulSoup...")
        images_requests = self.get_page_content_requests(self.base_url)
        
        logger.info("Extracting images using Selenium...")
        images_selenium = self.get_page_content_selenium(self.base_url)
        
        # Combine and deduplicate
        all_images = list(set(images_requests + images_selenium))
        logger.info(f"Found {len(all_images)} unique image URLs")
        
        # Download images
        downloaded_count = 0
        for i, url in enumerate(all_images, 1):
            if url in self.downloaded_images:
                continue
                
            filename = self.get_filename_from_url(url, i)
            if self.download_image(url, filename):
                self.downloaded_images.add(url)
                downloaded_count += 1
        
        logger.info(f"Downloaded {downloaded_count} images to {self.output_dir}")
        return downloaded_count

def main():
    """Main function"""
    scraper = ImageScraper()
    
    try:
        count = scraper.scrape_all_images()
        print(f"\n✅ Successfully downloaded {count} images to 'miraclestonex_images' folder!")
        
        # List downloaded files
        if scraper.output_dir.exists():
            files = list(scraper.output_dir.glob("*"))
            print(f"\n📁 Downloaded files ({len(files)}):")
            for file in sorted(files):
                print(f"  - {file.name}")
                
    except Exception as e:
        logger.error(f"Scraping failed: {e}")
        print(f"❌ Scraping failed: {e}")

if __name__ == "__main__":
    main()




