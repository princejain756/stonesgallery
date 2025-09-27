#!/usr/bin/env python3
"""
Image Analysis and Renaming Script using Local SmolVLM Model
This script analyzes images using the local SmolVLM model and renames them with descriptive names.
"""

import os
import json
import requests
import base64
from pathlib import Path
import re
from typing import List, Dict, Tuple
import time

class ImageAnalyzer:
    def __init__(self, model_url: str = "http://127.0.0.1:1234"):
        self.model_url = model_url
        self.supported_formats = {'.jpg', '.jpeg', '.png', '.webp'}
        
    def encode_image(self, image_path: str) -> str:
        """Encode image to base64 for API request"""
        with open(image_path, "rb") as image_file:
            return base64.b64encode(image_file.read()).decode('utf-8')
    
    def analyze_image(self, image_path: str) -> str:
        """Analyze image using local SmolVLM model"""
        try:
            # Encode image
            base64_image = self.encode_image(image_path)
            
            # Prepare request payload
            payload = {
                "model": "smolvlm-500m-instruct",
                "messages": [
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "text",
                                "text": "Analyze this image and provide a descriptive, SEO-friendly filename (without extension) that best describes the content. Focus on the main subject, colors, style, and key visual elements. Use kebab-case format (lowercase with hyphens). Be specific and descriptive. Examples: 'modern-abstract-painting-blue-geometric-shapes', 'luxury-watch-gold-dial-elegant', 'interior-design-living-room-modern-furniture'"
                            },
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": f"data:image/jpeg;base64,{base64_image}"
                                }
                            }
                        ]
                    }
                ],
                "max_tokens": 100,
                "temperature": 0.3
            }
            
            # Make API request
            response = requests.post(
                f"{self.model_url}/v1/chat/completions",
                json=payload,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            if response.status_code == 200:
                result = response.json()
                description = result['choices'][0]['message']['content'].strip()
                # Clean up the description to make it a valid filename
                description = re.sub(r'[^\w\s-]', '', description)
                description = re.sub(r'\s+', '-', description)
                description = description.lower()
                return description
            else:
                print(f"Error analyzing {image_path}: {response.status_code} - {response.text}")
                return None
                
        except Exception as e:
            print(f"Error analyzing {image_path}: {str(e)}")
            return None
    
    def get_safe_filename(self, description: str, extension: str, counter: int = 0) -> str:
        """Generate a safe filename with counter if needed"""
        if counter > 0:
            filename = f"{description}-{counter}{extension}"
        else:
            filename = f"{description}{extension}"
        
        # Ensure filename is not too long
        if len(filename) > 200:
            filename = filename[:200] + extension
        
        return filename
    
    def find_unused_filename(self, base_name: str, extension: str, directory: str) -> str:
        """Find an unused filename by adding counter if needed"""
        counter = 0
        while True:
            filename = self.get_safe_filename(base_name, extension, counter)
            full_path = os.path.join(directory, filename)
            if not os.path.exists(full_path):
                return filename
            counter += 1
    
    def process_images(self, directory: str, batch_size: int = 10) -> List[Dict]:
        """Process images in batches and rename them"""
        results = []
        image_files = []
        
        # Find all image files
        for file in os.listdir(directory):
            if any(file.lower().endswith(ext) for ext in self.supported_formats):
                image_files.append(file)
        
        print(f"Found {len(image_files)} image files to process")
        
        # Process in batches
        for i in range(0, len(image_files), batch_size):
            batch = image_files[i:i + batch_size]
            print(f"\nProcessing batch {i//batch_size + 1}/{(len(image_files) + batch_size - 1)//batch_size}")
            
            for filename in batch:
                file_path = os.path.join(directory, filename)
                print(f"Analyzing: {filename}")
                
                # Analyze image
                description = self.analyze_image(file_path)
                
                if description:
                    # Get file extension
                    _, ext = os.path.splitext(filename)
                    
                    # Generate new filename
                    new_filename = self.find_unused_filename(description, ext, directory)
                    new_path = os.path.join(directory, new_filename)
                    
                    # Rename file
                    try:
                        os.rename(file_path, new_path)
                        result = {
                            'original': filename,
                            'new': new_filename,
                            'description': description,
                            'status': 'success'
                        }
                        print(f"  ✓ Renamed to: {new_filename}")
                    except Exception as e:
                        result = {
                            'original': filename,
                            'new': new_filename,
                            'description': description,
                            'status': 'error',
                            'error': str(e)
                        }
                        print(f"  ✗ Error renaming: {str(e)}")
                    
                    results.append(result)
                else:
                    result = {
                        'original': filename,
                        'new': None,
                        'description': None,
                        'status': 'failed_analysis'
                    }
                    results.append(result)
                    print(f"  ✗ Failed to analyze")
                
                # Small delay to avoid overwhelming the model
                time.sleep(0.5)
        
        return results
    
    def save_results(self, results: List[Dict], output_file: str = "rename_results.json"):
        """Save renaming results to JSON file"""
        with open(output_file, 'w') as f:
            json.dump(results, f, indent=2)
        print(f"\nResults saved to {output_file}")

def main():
    analyzer = ImageAnalyzer()
    
    # Get current directory
    current_dir = os.getcwd()
    print(f"Processing images in: {current_dir}")
    
    # Process images
    results = analyzer.process_images(current_dir, batch_size=5)
    
    # Save results
    analyzer.save_results(results)
    
    # Print summary
    successful = sum(1 for r in results if r['status'] == 'success')
    failed = len(results) - successful
    
    print(f"\n=== SUMMARY ===")
    print(f"Total files processed: {len(results)}")
    print(f"Successfully renamed: {successful}")
    print(f"Failed: {failed}")

if __name__ == "__main__":
    main()
