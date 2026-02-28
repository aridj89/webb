import os
import django
from django.test import Client

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

def test_endpoints():
    client = Client()
    
    # 1. Test public Profile Endpoint
    response = client.get('/api/portfolio/profile/')
    assert response.status_code == 200, f"Profile endpoint failed: {response.status_code}"
    print(f"Profile API OK: {response.json()}")

    # 2. Test public Projects List
    response = client.get('/api/portfolio/projects/')
    assert response.status_code == 200, f"Projects endpoint failed: {response.status_code}"
    print(f"Projects API OK: {response.json()}")
    
    print("\nAll endpoints verified successfully!")

if __name__ == '__main__':
    test_endpoints()
