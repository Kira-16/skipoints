import urllib.request
import re

url = "https://www.ejder3200.com/Page/S/0/16/SKIPASS-FIYATLARIMIZ"
base_url = "https://www.ejder3200.com"

try:
    req = urllib.request.Request(
        url, 
        data=None, 
        headers={'User-Agent': 'Mozilla/5.0'}
    )
    with urllib.request.urlopen(req) as response:
        html = response.read().decode('utf-8')
        
    imgs = re.findall(r'<img[^>]+src="([^">]+)"', html)
    
    with open("skipass_images.txt", "w") as f:
        for img in imgs:
            if not img.startswith("http"):
                img = base_url + img
            f.write(img + "\n")
            
    print("Images saved to skipass_images.txt")

except Exception as e:
    print(f"Error: {e}")
