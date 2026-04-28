from django.urls import path
from .views import CurrentUserView, UserListView, UpdatePreferencesView

urlpatterns = [
    path('me/', CurrentUserView.as_view(), name='current-user'),
    path('users/', UserListView.as_view(), name='user-list'),
    path('preferences/', UpdatePreferencesView.as_view(), name='update-preferences'),
]

