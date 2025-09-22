from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.conf import settings
from django.contrib.admin.views.decorators import staff_member_required
import json
import os


def home(request):
    """Home page view"""
    context = {
        'page_title': 'Welcome to Our Donation Site',
        'hero_text': 'Make a difference in the world today!',
    }
    return render(request, 'home.html', context)


def about(request):
    """About page view"""
    context = {
        'page_title': 'About Us',
        'mission': 'Our mission is to help those in need through community donations.',
    }
    return render(request, 'about.html', context)


def donate(request):
    """Donation page view"""
    if request.method == 'POST':
        # Simulate processing time for loader demonstration
        import time
        time.sleep(2)
        return JsonResponse({
            'status': 'success',
            'message': 'Thank you for your donation!'
        })

    context = {
        'page_title': 'Make a Donation',
        'donation_amounts': [10, 25, 50, 100, 250, 500],
    }
    return render(request, 'donate.html', context)


@staff_member_required
def admin_controls(request):
    """Admin controls for loader management"""
    context = {
        'page_title': 'Admin Controls',
        'loader_enabled': getattr(settings, 'LOADER_ENABLED', True),
    }
    return render(request, 'admin_controls.html', context)


@require_http_methods(["POST"])
@staff_member_required
def disable_loader(request):
    """Disable loader globally"""
    try:
        # Update settings file (for development only)
        # In production, you'd want to use a database or environment variable
        success = update_loader_setting(False)

        return JsonResponse({
            'success': success,
            'message': 'Loader disabled successfully' if success else 'Failed to disable loader'
        })
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})


@require_http_methods(["POST"])
@staff_member_required
def enable_loader(request):
    """Enable loader globally"""
    try:
        # Update settings file (for development only)
        success = update_loader_setting(True)

        return JsonResponse({
            'success': success,
            'message': 'Loader enabled successfully' if success else 'Failed to enable loader'
        })
    except Exception as e:
        return JsonResponse({'success': False, 'error': str(e)})


def update_loader_setting(enabled):
    """Update LOADER_ENABLED setting in settings file (development only)"""
    try:
        settings_path = os.path.join(
            settings.BASE_DIR, 'donation_site', 'settings.py')

        with open(settings_path, 'r') as file:
            content = file.read()

        # Replace the LOADER_ENABLED line
        if 'LOADER_ENABLED = ' in content:
            import re
            pattern = r'LOADER_ENABLED = (True|False)'
            replacement = f'LOADER_ENABLED = {enabled}'
            content = re.sub(pattern, replacement, content)
        else:
            # Add the setting if it doesn't exist
            content += f'\n\n# Loader Configuration\nLOADER_ENABLED = {enabled}\n'

        with open(settings_path, 'w') as file:
            file.write(content)

        # Update the setting in memory
        settings.LOADER_ENABLED = enabled

        return True
    except Exception as e:
        print(f"Error updating loader setting: {e}")
        return False
