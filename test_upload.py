import requests

url = "http://127.0.0.1:5000/upload"
files = {'file': open("test.wav", 'rb')}

response = requests.post(url, files=files)

print("Status code:", response.status_code)
print("Raw response:", response.text)