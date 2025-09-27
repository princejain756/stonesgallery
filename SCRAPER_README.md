# Image Scraper for miraclestonex.in

This repository contains Python scripts to scrape all images from the miraclestonex.in website and save them to a local `miraclestonex_images` folder.

## Available Scripts

### 1. Simple Scraper (Recommended)
- **File**: `simple_scraper.py`
- **Requirements**: `simple_requirements.txt`
- **Features**: Uses only requests and BeautifulSoup (no browser automation needed)
- **Best for**: Quick setup, most reliable

### 2. Advanced Scraper
- **File**: `scrape_images.py`
- **Requirements**: `requirements.txt`
- **Features**: Uses Selenium + BeautifulSoup for dynamic content
- **Best for**: Complex websites with JavaScript-loaded images

## Quick Start

### Option 1: Simple Scraper (Recommended)

1. **Install dependencies**:
   ```bash
   pip install -r simple_requirements.txt
   ```

2. **Run the scraper**:
   ```bash
   python simple_scraper.py
   ```

### Option 2: Advanced Scraper

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Install Chrome WebDriver**:
   - Download ChromeDriver from https://chromedriver.chromium.org/
   - Make sure it's in your PATH or same directory as the script

3. **Run the scraper**:
   ```bash
   python scrape_images.py
   ```

## What the Scripts Do

1. **Extract Image URLs**: Find all image references from:
   - `<img>` tags (src, data-src, data-lazy, etc.)
   - CSS background-image properties
   - JavaScript code
   - CSS files

2. **Download Images**: Save all found images to `miraclestonex_images/` folder

3. **Organize Files**: Generate clean filenames and avoid duplicates

## Output

All images will be saved to the `miraclestonex_images/` folder with descriptive filenames.

## Troubleshooting

- **ChromeDriver issues**: Use the simple scraper instead
- **Permission errors**: Make sure you have write permissions in the directory
- **Network errors**: Check your internet connection and try again
- **Empty results**: The website might be using advanced anti-scraping measures

## Legal Notice

Please respect the website's terms of service and robots.txt file. This tool is for educational purposes only.




