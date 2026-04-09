from django.conf import settings
from django.contrib.auth import authenticate

from rest_framework import status
from rest_framework.permissions import AllowAny,IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.decorators import api_view,permission_classes

from .serializers import LoginSerializer, MeSerializer

@api_view(['POST'])
@permission_classes([AllowAny])
def auth_login(request):
    serializer = LoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    username = serializer.validated_data['username']
    password = serializer.validated_data['password']

    user = authenticate(request, username=username, password=password)

    if user is None:
            return Response(
                {'detail': 'Invalid username or password'},
                status=status.HTTP_401_UNAUTHORIZED
            )

    if not user.is_staff:
            return Response(
                {'detail': 'You are not allowed to access admin area'},
                status=status.HTTP_403_FORBIDDEN
            )

    refresh = RefreshToken.for_user(user)
    access_token = str(refresh.access_token)

    response = Response(
            {
                'message': 'Login successful',
                'user': MeSerializer(user).data,
            },
            status=status.HTTP_200_OK
        )

    response.set_cookie(
            key=settings.JWT_COOKIE_NAME,
            value=access_token,
            httponly=settings.JWT_COOKIE_HTTP_ONLY,
            secure=settings.JWT_COOKIE_SECURE,
            samesite=settings.JWT_COOKIE_SAMESITE,
            max_age=60 * 60,
            path="/",
        )
    return response

@api_view(['POST'])
@permission_classes([AllowAny])
def auth_logout(request):
    response = Response(
        {'message': 'Logout successful'},
        status=status.HTTP_200_OK
    )
    response.delete_cookie(
        key=settings.JWT_COOKIE_NAME,
        path="/",
        samesite=settings.JWT_COOKIE_SAMESITE,
    )
    return response

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def auth_me(request):
    serializer = MeSerializer(request.user)
    return Response(serializer.data, status=status.HTTP_200_OK)
