# from django.contrib.auth.models import User
# from rest_framework_simplejwt.views import TokenObtainPairView
# from rest_framework.response import Response

# class CustomLoginView(TokenObtainPairView):

#     def post(self, request, *args, **kwargs):
#         # FIRST: validate username/password using parent class
#         serializer = self.get_serializer(data=request.data)
#         serializer.is_valid(raise_exception=True)

#         user = User.objects.get(username=request.data["username"])

#         return Response({
#             "access": serializer.validated_data["access"],
#             "refresh": serializer.validated_data["refresh"],
#             "role": user.userprofile.role
#         })

from django.contrib.auth.models import User
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.response import Response
from rest_framework.exceptions import AuthenticationFailed

class CustomLoginView(TokenObtainPairView):

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            user = User.objects.get(username=request.data["username"])
            role = user.userprofile.role
        except:
            raise AuthenticationFailed("User profile missing or invalid")

        return Response({
            "access": serializer.validated_data["access"],
            "refresh": serializer.validated_data["refresh"],
            "role": role
        })