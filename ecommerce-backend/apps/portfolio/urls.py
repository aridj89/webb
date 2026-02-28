from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SiteProfileView, 
    ProjectListView, 
    ContactMessageCreateView,
    AdminProjectViewSet,
    AdminContactMessageViewSet
)

# Admin routers
router = DefaultRouter()
router.register(r'admin/projects', AdminProjectViewSet, basename='admin-projects')
router.register(r'admin/contacts', AdminContactMessageViewSet, basename='admin-contacts')

urlpatterns = [
    # Public endpoints
    path('profile/', SiteProfileView.as_view(), name='site-profile'),
    path('projects/', ProjectListView.as_view(), name='project-list'),
    path('contact/', ContactMessageCreateView.as_view(), name='contact-create'),
    
    # Admin endpoints
    path('', include(router.urls)),
]
