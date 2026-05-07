from django.contrib import admin
from .models import UserProfile, Area, WasteRecord, CollectionRecord
# Register your models here.

admin.site.register(UserProfile)
admin.site.register(Area)
admin.site.register(WasteRecord)
admin.site.register(CollectionRecord)