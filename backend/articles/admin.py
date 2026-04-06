from django.contrib import admin
from .models import Article


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "status", "view_count", "like_count", "created_at")
    list_filter = ("status",)
    search_fields = ("title", "summary", "content")