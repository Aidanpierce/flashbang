from django.urls import path, include
from django.conf.urls.static import static
from django.conf import settings
from . import views

# Views for the card and deck subsystem

app_name = "cards"
urlpatterns = [
    path("", views.index, name="index"),
    path("decks/<int:deck_id>/", views.deck, name="deck view"),
    path("decks/<int:deck_id>/edit/", views.deck_edit, name="deck edit"),
    path("card_edit/<int:card_id>/", views.card_edit, name="card edit"),
    path("input_api/", views.input_api, name="input_api"),

] + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
