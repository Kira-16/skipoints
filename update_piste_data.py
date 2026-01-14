import urllib.request
import re
import json
import os
from datetime import datetime

URL = "https://www.ejder3200.com/Main/PistBilgileri/1"
OUTPUT_FILE = "js/piste_data.json"

def fetch_and_parse():
    print(f"Fetching data from {URL}...")
    try:
        req = urllib.request.Request(
            URL, 
            data=None, 
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
        )
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            
        print("Parsing HTML...")
        
        # Structure identified:
        # <h4>
        #    <i class='... false/true ...'></i>
        #    NAME
        # </h4>
        
        # Regex to capture this block
        # Group 1: Icon Class
        # Group 2: Name
        pattern = re.compile(r"<h4[^>]*>\s*<i[^>]*class=['\"]([^'\"]*)['\"][^>]*></i>\s*(.*?)\s*</h4>", re.IGNORECASE | re.DOTALL)
        
        matches = pattern.findall(html)
        
        pistes = []
        
        for icon_class, name in matches:
            name = name.strip()
            
            # Skip if name is empty or looks like garbage (HTML tags)
            if not name or "<" in name:
                continue
                
            status = "closed"
            if "true" in icon_class.lower() or "check" in icon_class.lower():
                status = "open"
            
            # Determine type
            piste_type = "piste"
            upper_name = name.upper()
            if "LIFT" in upper_name or "GONDOL" in upper_name or "HALI" in upper_name or "BABY" in upper_name:
                piste_type = "lift"
            
            item = {
                "name": name,
                "status": status,
                "type": piste_type
            }
            
            pistes.append(item)
            
        data = {
            "last_updated": datetime.now().strftime("%d.%m.%Y %H:%M"),
            "items": pistes
        }
        
        # Ensure dir exists
        os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)
        
        with open(OUTPUT_FILE, "w", encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            
        print(f"Successfully saved {len(pistes)} items to {OUTPUT_FILE}")
        
    except Exception as e:
        print(f"Error occurred: {e}")

if __name__ == "__main__":
    fetch_and_parse()
