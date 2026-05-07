from django.shortcuts import render
from rest_framework import viewsets
from .models import Area, WasteRecord, CollectionRecord
from .serializers import (AreaSerializer, WasteRecordSerializer, CollectionRecordSerializer)
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
# from .permissions import IsAdmin, IsEncoder
# Create your views here.

class AreaViewSet(viewsets.ModelViewSet):
    queryset = Area.objects.all()
    serializer_class = AreaSerializer
    permission_classes = [IsAuthenticated]

class WasteRecordViewSet(viewsets.ModelViewSet):
    queryset = WasteRecord.objects.all()
    serializer_class = WasteRecordSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        user = self.request.user

        print(user.userprofile.role)
        if user.userprofile.role != "encoder":
            raise PermissionDenied("Only encoders can add records")

        serializer.save()

class CollectionRecordViewSet(viewsets.ModelViewSet):
    queryset = CollectionRecord.objects.all()
    serializer_class = CollectionRecordSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        user = self.request.user

        print(user.userprofile.role)
        if user.userprofile.role != "encoder":
            raise PermissionDenied("Only encoders can add collections")

        serializer.save()