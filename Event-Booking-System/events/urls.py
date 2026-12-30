
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.reverse import reverse

from .views import EventViewSet, BookingViewSet, RegisterView, LoginView

router = DefaultRouter()
router.register('events', EventViewSet)
router.register('bookings', BookingViewSet)


@api_view(['GET'])
def api_root(request):
    return Response({
        'events': reverse('event-list', request=request),
        'bookings': reverse('booking-list', request=request),
        'register': reverse('register', request=request),
        'login': reverse('login', request=request),
    })


urlpatterns = [
    path('', api_root, name='api-root'),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('', include(router.urls)),
]
