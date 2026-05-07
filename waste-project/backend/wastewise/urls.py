from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (AreaViewSet, WasteRecordViewSet, CollectionRecordViewSet)

router = DefaultRouter()
router.register(r'areas', AreaViewSet)
router.register(r'waste-records', WasteRecordViewSet)
router.register(r'collection-records', CollectionRecordViewSet)

urlpatterns = [
    path('', include(router.urls)),
]