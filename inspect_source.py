import urllib.request
    
url = "https://www.ejder3200.com/Main/PistBilgileri/1"
try:
    with urllib.request.urlopen(url) as response:
        html = response.read().decode('utf-8')
        
    lines = html.splitlines()
    for i, line in enumerate(lines):
        if "Ejder Slope" in line:
            print("--- CONTEXT START ---")
            for j in range(max(0, i-5), min(len(lines), i+3)):
                print(f"Line {j}: {lines[j].strip()}")
            print("--- CONTEXT END ---")
            break # Just one occurrence is enough
            
except Exception as e:
    print(f"Error: {e}")
