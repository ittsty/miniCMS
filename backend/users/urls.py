from django.urls import path
from .views import auth_login, auth_logout,auth_me

urlpatterns = [
    path('login/', auth_login, name='auth-login'),
    path('logout/', auth_logout, name='auth-logout'),
    path('me/', auth_me, name='auth-me'),
]