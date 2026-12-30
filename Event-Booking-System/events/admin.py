
from django.contrib import admin
from .models import Event, Booking


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'category', 'date', 'location', 'price')
    search_fields = ('title', 'category', 'location')


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('id', 'customer_name', 'event', 'mobile', 'tickets', 'total_price', 'status')
    search_fields = ('customer_name', 'email', 'mobile')
