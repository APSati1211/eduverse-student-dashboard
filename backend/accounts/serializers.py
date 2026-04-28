from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import LearningPreference

User = get_user_model()


class LearningPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = LearningPreference
        fields = '__all__'
        read_only_fields = ('user',)


class UserSerializer(serializers.ModelSerializer):
    preferences = LearningPreferenceSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'avatar', 
                  'institution', 'location', 'bio', 'joined_date', 'xp', 'streak', 'preferences']
        read_only_fields = ('id', 'joined_date', 'xp', 'streak')


class UserProfileSerializer(serializers.ModelSerializer):
    preferences = LearningPreferenceSerializer()
    name = serializers.SerializerMethodField()
    
    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'avatar', 'institution', 'location', 
                  'bio', 'joined_date', 'xp', 'streak', 'preferences']
    
    def get_name(self, obj):
        return obj.get_full_name() or obj.username
    
    def update(self, instance, validated_data):
        preferences_data = validated_data.pop('preferences', None)
        
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        if preferences_data:
            pref, created = LearningPreference.objects.get_or_create(user=instance)
            for attr, value in preferences_data.items():
                setattr(pref, attr, value)
            pref.save()
        
        return instance

