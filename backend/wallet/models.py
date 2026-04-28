from django.db import models
from django.conf import settings


class Wallet(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='wallet')
    address = models.CharField(max_length=255, blank=True, default='')
    network = models.CharField(max_length=100, default='Polygon Mainnet')
    connected = models.BooleanField(default=False)
    edu_balance = models.PositiveIntegerField(default=0)
    
    def __str__(self):
        return f"{self.user.email} Wallet"


class Credential(models.Model):
    TYPE_CHOICES = [
        ('SBT', 'SBT'),
        ('NFT', 'NFT'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='credentials')
    title = models.CharField(max_length=255)
    issuer = models.CharField(max_length=255)
    date = models.DateField()
    credential_type = models.CharField(max_length=10, choices=TYPE_CHOICES, default='SBT')
    image = models.CharField(max_length=10, default='🏆')
    verified = models.BooleanField(default=True)
    token_id = models.CharField(max_length=100, blank=True, default='')
    color_from = models.CharField(max_length=50, default='from-purple-500')
    color_to = models.CharField(max_length=50, default='to-indigo-600')
    
    def __str__(self):
        return self.title


class SkillPassportEntry(models.Model):
    LEVEL_CHOICES = [
        ('Mastered', 'Mastered'),
        ('Advanced', 'Advanced'),
        ('Intermediate', 'Intermediate'),
        ('Beginner', 'Beginner'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='skill_passport')
    name = models.CharField(max_length=100)
    level = models.CharField(max_length=20, choices=LEVEL_CHOICES, default='Beginner')
    progress = models.PositiveIntegerField(default=0)
    category = models.CharField(max_length=100, blank=True, default='')
    
    class Meta:
        unique_together = ('user', 'name')
    
    def __str__(self):
        return f"{self.user.email} - {self.name}"


class TokenTransaction(models.Model):
    TXN_CHOICES = [
        ('earn', 'Earn'),
        ('spend', 'Spend'),
        ('transfer', 'Transfer'),
    ]
    
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='transactions')
    amount = models.IntegerField()
    transaction_type = models.CharField(max_length=20, choices=TXN_CHOICES, default='earn')
    description = models.CharField(max_length=255, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.transaction_type} {self.amount} EDU"

