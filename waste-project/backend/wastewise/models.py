from django.db import models
from django.contrib.auth.models import User
# Create your models here.

class UserProfile(models.Model):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('encoder', 'Encoder'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

    def __str__(self):
        return self.user.username
    
class Area(models.Model):
    name = models.CharField(max_length=100)
    population = models.IntegerField()

    def __str__(self):
        return self.name


class WasteRecord(models.Model):
    WASTE_TYPES = [
        ('Biodegradable', 'Biodegradable'),
        ('Non-Biodegradable', 'Non-Biodegradable'),
        ('Recyclable', 'Recyclable'),
        ('Special Waste', 'Special Waste'),
        ('Hazardous Waste', 'Hazardous Waste'),
    ]

    area = models.ForeignKey(Area, on_delete=models.CASCADE)
    waste_type = models.CharField(max_length=50, choices=WASTE_TYPES)
    volume = models.FloatField()
    collection_date = models.DateField()

    def __str__(self):
        return f"{self.area} - {self.waste_type}"
    
class CollectionRecord(models.Model):
    area = models.ForeignKey(Area, on_delete=models.CASCADE)
    collector_name = models.CharField(max_length=100)
    collection_schedule = models.DateField()
    status = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.area} - {self.collector_name}"