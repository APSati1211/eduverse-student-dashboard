from django.contrib import admin
from .models import Wallet, Credential, SkillPassportEntry, TokenTransaction


@admin.register(Wallet)
class WalletAdmin(admin.ModelAdmin):
    list_display = ['user', 'connected', 'network', 'edu_balance']


@admin.register(Credential)
class CredentialAdmin(admin.ModelAdmin):
    list_display = ['title', 'user', 'issuer', 'credential_type', 'verified', 'date']
    list_filter = ['credential_type', 'verified']


@admin.register(SkillPassportEntry)
class SkillPassportEntryAdmin(admin.ModelAdmin):
    list_display = ['user', 'name', 'level', 'progress', 'category']
    list_filter = ['level', 'category']


@admin.register(TokenTransaction)
class TokenTransactionAdmin(admin.ModelAdmin):
    list_display = ['user', 'amount', 'transaction_type', 'created_at']
    list_filter = ['transaction_type']

