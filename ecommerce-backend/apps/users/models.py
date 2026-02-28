from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    # Determine type of user (admin/regular)
    is_customer = models.BooleanField(default=True)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    profile_picture = models.ImageField(upload_to='profile_pics/', blank=True, null=True)
    
    def __str__(self):
        return self.username
