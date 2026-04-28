from rest_framework import serializers
from .models import Wallet, Credential, SkillPassportEntry, TokenTransaction


class WalletSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wallet
        fields = '__all__'
        read_only_fields = ('user',)


class CredentialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Credential
        fields = '__all__'
        read_only_fields = ('user',)


class SkillPassportEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = SkillPassportEntry
        fields = '__all__'
        read_only_fields = ('user',)


class TokenTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TokenTransaction
        fields = '__all__'
        read_only_fields = ('user', 'created_at')

