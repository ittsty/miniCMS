from rest_framework import serializers
from .models import Article


class ArticleListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = ['id', 'title', 'summary', 'like_count', 'view_count']


class ArticleDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = [
            'id',
            'title',
            'summary',
            'content',
            'status',
            'like_count',
            'view_count',
            'created_at',
            'updated_at',
        ]


class ArticleAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = '__all__'
        read_only_fields = ['view_count', 'like_count', 'created_at', 'updated_at']

    def validate_title(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError('Title is required.')
        return value

    def validate_content(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError('Content is required.')
        return value

    def validate_status(self, value):
        if value not in ['draft', 'published']:
            raise serializers.ValidationError('Status must be draft or published.')
        return value