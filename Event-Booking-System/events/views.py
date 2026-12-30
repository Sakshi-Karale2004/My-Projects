
from rest_framework import viewsets, generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from django.contrib.auth.models import User
from django.contrib.auth import authenticate

from .models import Event, Booking
from .serializers import EventSerializer, BookingSerializer, RegisterSerializer


# Event API
class EventViewSet(viewsets.ModelViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer


# Booking API
class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.select_related('event').all()
    serializer_class = BookingSerializer


# Registration API
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()
        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Registration successful",
            "user_id": user.id,
            "username": user.username,
            "token": token.key
        }, status=status.HTTP_201_CREATED)


# Login API
class LoginView(APIView):
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        users = User.objects.filter(email__iexact=email)

        for user_record in users:
            user = authenticate(
                username=user_record.username,
                password=password
            )

            if user:
                token, created = Token.objects.get_or_create(user=user)

                return Response({
                    "message": "Login successful",
                    "user_id": user.id,
                    "username": user.username,
                    "email": user.email,
                    "token": token.key
                }, status=status.HTTP_200_OK)

        return Response({
            "error": "Invalid email or password"
        }, status=status.HTTP_400_BAD_REQUEST)
