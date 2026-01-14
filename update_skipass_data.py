import urllib.request
import re
import json
import os
from datetime import datetime

URL = "https://www.ejder3200.com/Page/S/0/16/SKIPASS-FIYATLARIMIZ"
BASE_URL = "https://www.ejder3200.com"
OUTPUT_FILE = "js/skipass_data.json"

def fetch_skipass_image():
    print(f"Fetching data from {URL}...")
    try:
        req = urllib.request.Request(
            URL, 
            data=None, 
            headers={'User-Agent': 'Mozilla/5.0'}
        )
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            
        print("Parsing HTML for images...")
        
        # Regex to find images in ResimStok folder
        # Pattern: /Images/ResimStok/[some-filename].png|jpg
        pattern = re.compile(r'(/Images/ResimStok/[^"\']+\.(?:png|jpg|jpeg))', re.IGNORECASE)
        
        matches = pattern.findall(html)
        
        # Deduplicate and format
        images = []
        seen = set()
        
        for m in matches:
            if m not in seen:
                full_url = BASE_URL + m
                images.append(full_url)
                seen.add(m)
                
        # If no ResimStok images, fallback to all images? No, stick to specific to avoid logos.
        
        data = {
            "last_updated": datetime.now().strftime("%d.%m.%Y %H:%M"),
            "images": images
        }
        
        # Ensure dir exists
        os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)
        
        with open(OUTPUT_FILE, "w", encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            
        print(f"Successfully saved {len(images)} images to {OUTPUT_FILE}")
        print(images)
        
    except Exception as e:
        print(f"Error occurred: {e}")

if __name__ == "__main__":
    fetch_skipass_image()
