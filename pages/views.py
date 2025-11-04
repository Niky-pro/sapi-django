from django.http import HttpResponse
from django.views.generic import TemplateView
from django.contrib.auth.decorators import login_required
from django.utils.decorators import method_decorator



class HomeView(TemplateView):
    template_name = 'home.html'
class LoginView(TemplateView):
    template_name = 'login.html'
class RegistroView(TemplateView):
    template_name = 'registro.html'
class PerfdiscView(TemplateView):
    template_name = 'perfil-discapacitado.html'
class PerfdondView(TemplateView):
    template_name = 'perfil-donador.html'
class PublicacionView(TemplateView):
    template_name = 'publicacion.html'
class DonacionView(TemplateView):
    template_name = 'donacion.html'