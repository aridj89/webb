from rest_framework import generics, viewsets
from rest_framework.permissions import AllowAny, IsAdminUser
from .models import SiteProfile, Project, ContactMessage
from .serializers import SiteProfileSerializer, ProjectSerializer, ContactMessageSerializer

class SiteProfileView(generics.RetrieveAPIView):
    """
    Returns the single site profile containing about text and job title.
    """
    queryset = SiteProfile.objects.all()
    serializer_class = SiteProfileSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        # Always return the first/only profile in the DB
        profile, created = SiteProfile.objects.get_or_create(id=1, defaults={
            'job_title': 'Default Job Title',
            'about_text': 'Write your about text here.'
        })
        return profile

class ProjectListView(generics.ListAPIView):
    """
    Publicly lists all projects for the portfolio.
    """
    queryset = Project.objects.all().order_by('-created_at')
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]

class ContactMessageCreateView(generics.CreateAPIView):
    """
    Public endpoint to submit a contact form message.
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]

# Admin endpoints for managing portfolio content
class AdminProjectViewSet(viewsets.ModelViewSet):
    """
    Admin-only endpoint to Create/Read/Update/Delete projects.
    """
    queryset = Project.objects.all().order_by('-created_at')
    serializer_class = ProjectSerializer
    permission_classes = [IsAdminUser]

class AdminContactMessageViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Admin-only endpoint to view submitted contact messages.
    """
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = ContactMessageSerializer
    permission_classes = [IsAdminUser]
