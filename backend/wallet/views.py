from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import Wallet, Credential, SkillPassportEntry, TokenTransaction
from .serializers import (
    WalletSerializer, CredentialSerializer,
    SkillPassportEntrySerializer, TokenTransactionSerializer
)


class WalletDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        wallet, created = Wallet.objects.get_or_create(user=request.user)
        serializer = WalletSerializer(wallet)
        return Response(serializer.data)
    
    def put(self, request):
        wallet, created = Wallet.objects.get_or_create(user=request.user)
        serializer = WalletSerializer(wallet, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CredentialListView(generics.ListAPIView):
    serializer_class = CredentialSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Credential.objects.filter(user=self.request.user)


class CredentialCreateView(generics.CreateAPIView):
    serializer_class = CredentialSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class SkillPassportView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        entries = SkillPassportEntry.objects.filter(user=request.user)
        serializer = SkillPassportEntrySerializer(entries, many=True)
        return Response(serializer.data)


class TransactionListView(generics.ListAPIView):
    serializer_class = TokenTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return TokenTransaction.objects.filter(user=self.request.user).order_by('-created_at')

