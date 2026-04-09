from django.urls import path
from .views import (
    public_article_list,
    public_article_detail,
    like_article,
    admin_article_list_create,
    admin_article_detail,
    increase_article_view
)

urlpatterns = [
    path('articles/', public_article_list, name='public-article-list'),
    path('articles/<int:article_id>/', public_article_detail, name='public-article-detail'),
    path('articles/<int:article_id>/view/', increase_article_view, name='increase-article-view'),
    path('articles/<int:article_id>/like/', like_article, name='like-article'),

    path('admin/articles/', admin_article_list_create, name='admin-article-list-create'),
    path('admin/articles/<int:article_id>/', admin_article_detail, name='admin-article-detail'),
]