from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from .serializers import RegisterSerializer, UserSerializer

User = get_user_model()

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = RegisterSerializer

class DashboardView(APIView):
    permission_classes = (IsAuthenticated,)

    def get(self, request):
        user = request.user
        serializer = UserSerializer(user)
        
        # Return different dashboard data based on user role
        if user.is_staff:
            return Response({
                "message": f"Welcome Admin {user.username}!",
                "user": serializer.data,
                "role": "admin"
            })
        else:
            return Response({
                "message": f"Welcome {user.username}!",
                "user": serializer.data,
                "role": "customer"
            })
