from django.shortcuts import get_object_or_404
from django.db.models import F
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from users.permissions import IsAdminUserStaff
from .models import Article
from .serializers import (
    ArticleListSerializer,
    ArticleDetailSerializer,
    ArticleAdminSerializer,
)


@api_view(['GET'])
@permission_classes([AllowAny])
def public_article_list(request):
    articles = Article.objects.filter(status='published').order_by('-created_at')
    serializer = ArticleListSerializer(articles, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def public_article_detail(request, article_id):
    article = get_object_or_404(Article, id=article_id, status='published')
    serializer = ArticleDetailSerializer(article)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([AllowAny])
def increase_article_view(request, article_id):
    article = get_object_or_404(Article, id=article_id, status='published')

    article.view_count = F('view_count') + 1
    article.save(update_fields=['view_count'])
    article.refresh_from_db()

    return Response(
        {
            'message': 'View count increased successfully',
            'view_count': article.view_count,
        },
        status=status.HTTP_200_OK
    )

@api_view(['POST'])
@permission_classes([AllowAny])
def like_article(request, article_id):
    article = get_object_or_404(Article, id=article_id, status='published')

    article.like_count = F('like_count') + 1
    article.save(update_fields=['like_count'])
    article.refresh_from_db()

    return Response(
        {
            'message': 'Article liked successfully',
            'like_count': article.like_count,
        },
        status=status.HTTP_200_OK
    )


@api_view(['GET', 'POST'])
@permission_classes([IsAdminUserStaff])
def admin_article_list_create(request):
    if request.method == 'GET':
        articles = Article.objects.all().order_by('-created_at')
        serializer = ArticleAdminSerializer(articles, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    serializer = ArticleAdminSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
@permission_classes([IsAdminUserStaff])
def admin_article_detail(request, article_id):
    article = get_object_or_404(Article, id=article_id)

    if request.method == 'GET':
        serializer = ArticleAdminSerializer(article)
        return Response(serializer.data, status=status.HTTP_200_OK)

    if request.method in ['PUT', 'PATCH']:
        serializer = ArticleAdminSerializer(
            article,
            data=request.data,
            partial=(request.method == 'PATCH')
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    article.delete()
    return Response(
        {'message': 'Article deleted successfully'},
        status=status.HTTP_204_NO_CONTENT
    )