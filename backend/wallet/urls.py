from django.urls import path
from .views import (
    WalletDetailView, CredentialListView, CredentialCreateView,
    SkillPassportView, TransactionListView
)

urlpatterns = [
    path('', WalletDetailView.as_view(), name='wallet'),
    path('credentials/', CredentialListView.as_view(), name='credentials'),
    path('credentials/create/', CredentialCreateView.as_view(), name='create-credential'),
    path('skill-passport/', SkillPassportView.as_view(), name='skill-passport'),
    path('transactions/', TransactionListView.as_view(), name='transactions'),
]

