from rest_framework import generics, status, permissions
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from .serializers import RegisterSerializer, UserSerializer

User = get_user_model()

class IsPrincipalAdmin(permissions.BasePermission):
    """
    Custom permission to only allow the principal admin (aridjbouzidi789)
    to access certain administrative views.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and 
                    request.user.username == 'aridjbouzidi789')

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = RegisterSerializer

class MeView(APIView):
    """Returns or updates the currently authenticated user's profile."""
    permission_classes = (IsAuthenticated,)

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)

    def patch(self, request):
        serializer = UserSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserListView(generics.ListAPIView):
    """Lists all users. Restricted to Staff Members."""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = (IsAdminUser,)

class DashboardView(APIView):
    permission_classes = (IsAuthenticated,)

    def get(self, request):
        user = request.user
        serializer = UserSerializer(user)

        if user.username == 'aridjbouzidi789':
            return Response({
                "message": f"Welcome Principal Admin {user.username}!",
                "user": serializer.data,
                "role": "superadmin"
            })
        elif user.is_staff:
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

class ToggleStaffView(APIView):
    """Toggles the is_staff status of a user. Restricted to Principal Admin."""
    permission_classes = (IsPrincipalAdmin,)

    def post(self, request, pk):
        try:
            user_to_toggle = User.objects.get(pk=pk)
            
            # Prevent demoting self
            if user_to_toggle == request.user:
                return Response({"error": "You cannot demote yourself."}, 
                                status=status.HTTP_400_BAD_REQUEST)
            
            user_to_toggle.is_staff = not user_to_toggle.is_staff
            user_to_toggle.save()
            
            return Response({
                "message": f"User {user_to_toggle.username} staff status updated to {user_to_toggle.is_staff}.",
                "is_staff": user_to_toggle.is_staff
            })
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)

class UserDeleteView(APIView):
    """Deletes a user. Restricted to Principal Admin."""
    permission_classes = (IsPrincipalAdmin,)

    def delete(self, request, pk):
        try:
            user_to_delete = User.objects.get(pk=pk)
            
            # Prevent deleting self
            if user_to_delete == request.user:
                return Response({"error": "You cannot delete yourself."}, 
                                status=status.HTTP_400_BAD_REQUEST)
            
            username = user_to_delete.username
            user_to_delete.delete()
            
            return Response({"message": f"User {username} deleted successfully."})
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)
