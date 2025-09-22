# def loader_context(request):
#     """Add loader settings to template context"""
#     show_loader = True

#     # Don't show loader for AJAX requests
#     if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
#         show_loader = False

#     # Don't show loader for subsequent page visits in same session
#     if request.session.get('loader_shown', False):
#         show_loader = False

#     # Don't show loader if user explicitly skips
#     if request.GET.get('skip_loader') == 'true':
#         show_loader = False

#     # Mark loader as shown for this session
#     if show_loader:
#         request.session['loader_shown'] = True

#     return {
#         'show_loader': show_loader,
#     }


from django.conf import settings


def loader_context(request):
    """Add loader settings to template context"""

    # Check if loader is globally disabled in settings
    loader_enabled = getattr(settings, 'LOADER_ENABLED', True)

    if not loader_enabled:
        return {'show_loader': False}

    show_loader = True

    # Don't show loader for AJAX requests
    if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
        show_loader = False

    # Don't show loader for API endpoints
    if request.path.startswith('/api/'):
        show_loader = False

    # Don't show loader if user explicitly skips via URL parameter
    if request.GET.get('skip_loader') == 'true':
        show_loader = False

    # Don't show loader for admin pages
    if request.path.startswith('/admin/'):
        show_loader = False

    return {
        'show_loader': show_loader,
        'loader_enabled': loader_enabled,
    }
