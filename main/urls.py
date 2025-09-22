from django.urls import path
from . import views

app_name = 'main'

urlpatterns = [
    path('', views.home, name='home'),
    path('about/', views.about, name='about'),
    path('donate/', views.donate, name='donate'),
    path('admin-controls/', views.admin_controls, name='admin_controls'),
    path('disable-loader/', views.disable_loader, name='disable_loader'),
    path('enable-loader/', views.enable_loader, name='enable_loader'),
]
