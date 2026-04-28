from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import ChatSession, ChatMessage
from .serializers import ChatSessionSerializer, ChatMessageSerializer


class ChatSessionListCreateView(generics.ListCreateAPIView):
    serializer_class = ChatSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ChatSession.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ChatSessionDetailView(generics.RetrieveAPIView):
    serializer_class = ChatSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ChatSession.objects.filter(user=self.request.user)


class SendMessageView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request):
        session_id = request.data.get('session_id')
        content = request.data.get('content', '')
        
        if session_id:
            session = get_object_or_404(ChatSession, id=session_id, user=request.user)
        else:
            session = ChatSession.objects.create(user=request.user, title='New Chat')
        
        ChatMessage.objects.create(session=session, role='user', content=content)
        
        # Mock AI response
        mock_responses = [
            "I'd be happy to help! Let me break this down in simple terms...",
            "That's a great question. Here's what you need to know...",
            "Let me think about that for a moment...",
            "Here's a step-by-step explanation that should help clarify things.",
        ]
        import random
        ai_response = random.choice(mock_responses) + ' [This is a demo response from the Django backend.]'
        
        ChatMessage.objects.create(session=session, role='assistant', content=ai_response)
        
        serializer = ChatSessionSerializer(session)
        return Response(serializer.data)

