from django.urls import path 
from .views import  HomeView, LoginView, RegistroView, PerfdiscView, PerfdondView, PublicacionView, DonacionView
urlpatterns = [
    #nombre (parametro) pSara identificar esta url 
    #importar la clase homePageView
    #path = generar la ruta
    # '' = nombre url
    
    path('', HomeView.as_view(), name='home'),
    path('login/', LoginView.as_view(), name='login'),
    path('registro/', RegistroView.as_view(), name='registro'),
    path('perfdisc/', PerfdiscView.as_view(), name='perfdisc'),
    path('perfdond/', PerfdondView.as_view(), name='perfildond'),
    path('publi/', PublicacionView.as_view(), name='publi'),
    path('donacion/', DonacionView.as_view(), name='donacion'),

]
