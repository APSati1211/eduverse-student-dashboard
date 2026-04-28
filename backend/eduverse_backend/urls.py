"""
URL configuration for eduverse_backend project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from accounts.internal_views import (
    internal_sync_user, internal_sync_course, internal_sync_assignment,
    internal_sync_grade, internal_sync_live_session, internal_notify_event
)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/accounts/', include('accounts.urls')),
    path('api/courses/', include('courses.urls')),
    path('api/learning-paths/', include('learning_paths.urls')),
    path('api/assignments/', include('assignments.urls')),
    path('api/wallet/', include('wallet.urls')),
    path('api/community/', include('community.urls')),
    path('api/dashboard/', include('dashboard.urls')),
    path('api/mentor/', include('mentor.urls')),

    # Internal Microservice Endpoints
    path('api/internal/sync-user/', internal_sync_user, name='internal-sync-user'),
    path('api/internal/sync-course/', internal_sync_course, name='internal-sync-course'),
    path('api/internal/sync-assignment/', internal_sync_assignment, name='internal-sync-assignment'),
    path('api/internal/sync-grade/', internal_sync_grade, name='internal-sync-grade'),
    path('api/internal/sync-live-session/', internal_sync_live_session, name='internal-sync-live-session'),
    path('api/internal/notify-event/', internal_notify_event, name='internal-notify-event'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

