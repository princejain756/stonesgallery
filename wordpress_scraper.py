#!/usr/bin/env python3
"""
WordPress Image Scraper for miraclestonex.in
This script is specifically designed to handle WordPress sites and their media galleries
"""

import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
import re
from pathlib import Path
import logging
import time
import json

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class WordPressImageScraper:
    def __init__(self, base_url="https://miraclestonex.in/", output_dir="miraclestonex_images"):
        self.base_url = base_url
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(exist_ok=True)
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5',
            'Accept-Encoding': 'gzip, deflate',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
        })
        self.downloaded_images = set()
        
    def get_page_content(self, url):
        """Get page content using requests and BeautifulSoup"""
        try:
            logger.info(f"Fetching content from {url}")
            response = self.session.get(url, timeout=30)
            response.raise_for_status()
            soup = BeautifulSoup(response.content, 'html.parser')
            
            image_urls = []
            
            # Find all img tags with various attributes
            for img in soup.find_all('img'):
                for attr in ['src', 'data-src', 'data-lazy', 'data-original', 'data-srcset', 'srcset']:
                    if img.get(attr):
                        urls = self.extract_urls_from_attribute(img[attr])
                        for img_url in urls:
                            full_url = urljoin(url, img_url)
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
            
            # Find images in script tags (for lazy loading and galleries)
            for script in soup.find_all('script'):
                if script.string:
                    # Look for various image URL patterns in JavaScript
                    patterns = [
                        r'["\']([^"\']*\.(?:jpg|jpeg|png|gif|webp|svg))["\']',
                        r'url\(["\']?([^"\']+)["\']?\)',
                        r'src["\']?\s*:\s*["\']([^"\']+)["\']',
                        r'image["\']?\s*:\s*["\']([^"\']+)["\']',
                    ]
                    
                    for pattern in patterns:
                        js_images = re.findall(pattern, script.string, re.IGNORECASE)
                        for img_url in js_images:
                            full_url = urljoin(url, img_url)
                            if self.is_valid_image_url(full_url):
                                image_urls.append(full_url)
            
            # Try to find WordPress media gallery endpoints
            wp_media_urls = self.find_wordpress_media_urls(url)
            image_urls.extend(wp_media_urls)
            
            return list(set(image_urls))  # Remove duplicates
            
        except Exception as e:
            logger.error(f"Error getting page content: {e}")
            return []
    
    def extract_urls_from_attribute(self, attr_value):
        """Extract URLs from srcset or other multi-URL attributes"""
        if ',' in attr_value:
            # Handle srcset format: "url1 1x, url2 2x"
            urls = []
            for part in attr_value.split(','):
                url = part.strip().split()[0]  # Get URL before any descriptors
                urls.append(url)
            return urls
        else:
            return [attr_value]
    
    def find_wordpress_media_urls(self, base_url):
        """Try to find WordPress media gallery URLs"""
        media_urls = []
        
        # Common WordPress media endpoints
        wp_endpoints = [
            '/wp-json/wp/v2/media',
            '/wp-json/wp/v2/media?per_page=100',
            '/wp-json/wp/v2/media?per_page=100&page=1',
            '/wp-json/wp/v2/media?per_page=100&page=2',
            '/wp-json/wp/v2/media?per_page=100&page=3',
        ]
        
        for endpoint in wp_endpoints:
            try:
                url = urljoin(base_url, endpoint)
                logger.info(f"Trying WordPress API endpoint: {url}")
                response = self.session.get(url, timeout=15)
                if response.status_code == 200:
                    data = response.json()
                    if isinstance(data, list):
                        for item in data:
                            if 'source_url' in item:
                                media_urls.append(item['source_url'])
                            if 'media_details' in item and 'sizes' in item['media_details']:
                                for size in item['media_details']['sizes'].values():
                                    if 'source_url' in size:
                                        media_urls.append(size['source_url'])
            except Exception as e:
                logger.debug(f"WordPress API endpoint {endpoint} failed: {e}")
                continue
        
        return media_urls
    
    def extract_images_from_css(self, css_url):
        """Extract image URLs from CSS files"""
        try:
            response = self.session.get(css_url, timeout=15)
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
            logger.debug(f"Error extracting images from CSS {css_url}: {e}")
            return []
    
    def is_valid_image_url(self, url):
        """Check if URL is a valid image"""
        if not url:
            return False
        
        # Skip data URLs and very long URLs that are likely CSS or other content
        if url.startswith('data:') or len(url) > 1000:
            return False
        
        # Check if URL has image extension
        image_extensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg', '.ico']
        parsed_url = urlparse(url)
        path = parsed_url.path.lower()
        
        # Check file extension
        if any(path.endswith(ext) for ext in image_extensions):
            return True
        
        # Check if URL contains image-related keywords
        image_keywords = ['image', 'img', 'photo', 'picture', 'gallery', 'media', 'upload']
        if any(keyword in url.lower() for keyword in image_keywords):
            return True
        
        # Check if it's a WordPress uploads directory
        if '/wp-content/uploads/' in url.lower():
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
            filename = f"miraclestonex_image_{index:03d}{ext}"
        
        # Clean filename and limit length
        filename = re.sub(r'[^\w\-_\.]', '_', filename)
        
        # Limit filename length to 200 characters (filesystem limit is usually 255)
        if len(filename) > 200:
            name, ext = os.path.splitext(filename)
            filename = name[:200-len(ext)] + ext
        
        # Ensure unique filename
        base, ext = os.path.splitext(filename)
        counter = 1
        original_filename = filename
        while (self.output_dir / filename).exists():
            # Truncate base name if adding counter would make it too long
            max_base_len = 200 - len(ext) - len(f"_{counter}")
            truncated_base = base[:max_base_len] if len(base) > max_base_len else base
            filename = f"{truncated_base}_{counter}{ext}"
            counter += 1
        
        return filename
    
    def scrape_all_images(self):
        """Main method to scrape all images from the website"""
        logger.info(f"Starting image scraping from {self.base_url}")
        
        # Get images
        logger.info("Extracting images...")
        all_images = self.get_page_content(self.base_url)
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
    scraper = WordPressImageScraper()
    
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
