from django.urls import path
from .views import SkillTreeView, UpdateNodeProgressView

urlpatterns = [
    path('tree/', SkillTreeView.as_view(), name='skill-tree'),
    path('progress/<int:node_id>/', UpdateNodeProgressView.as_view(), name='update-node-progress'),
]

