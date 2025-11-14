from django.shortcuts import render, get_object_or_404, reverse
from django.http import HttpResponse, HttpResponseBadRequest, JsonResponse, HttpResponseRedirect
from .models import Deck, Card
from django.contrib.auth import login, authenticate
import json
# Create your views here.

# So for this, I have a couple options. I could try and build it to make sense
# from the start, now. Or I could follow the tutorial and get in trouble later.
# But it would work. Nah. I'm def gonna make it work for me here.



def index(request):
    deck_list = Deck.objects.all()
    context = {"deck_list": deck_list}
    return render(request, "cards/index.html", context)


def deck(request, deck_id):
    this_deck = get_object_or_404(Deck, pk=deck_id)
    context = {"this_deck": this_deck}
    return render(request, "cards/deck_view.html", context)


def deck_edit(request, deck_id):

    this_deck = get_object_or_404(Deck, pk=deck_id)
    card_list = Card.objects.filter(deck=this_deck.id)
    context = {
        "this_deck": this_deck,
        "card_list": card_list
    }
    return render(request, "cards/deck_edit.html", context)


def card_edit(request, card_id):
    card = get_object_or_404(Card, pk=card_id)
    if request.method == 'GET':
        context = {"card": card}
        return render(request, "cards/card_edit.html", context)
    elif request.method == 'POST':
        try:
            question_text = request.POST["questionText"]
            answer_text = request.POST["answerText"]
        except KeyError as k:
            # so this raises itself whenever there isn't anything
            # in the post request that's questionText. So we just
            # have two paths
            context = {"error_message": "Something went wrong.",
                       "card": card}
            return render(request, "cards/card_edit.html", context)
        # if the post "questionText" and "answerText" args exist,
        # save them to the card and redirect to the deck edit.
        card.answer_text = answer_text
        card.question_text = question_text
        card.save()
        return HttpResponseRedirect(reverse("cards:deck edit", args=(card.deck.id,)))


def answer(request, card_id):
    return HttpResponse("You're lookin at the answer for card %s." % card_id)


def question(request, card_id):
    return HttpResponse("You're lookin at the question for card %s." % card_id)


# def hello_world(request):
#     # Okay. Let's make a simple ass, hello world type GET api.
#     is_ajax = request.headers.get('X-Requested-With') == 'XMLHttpRequest'
#
#     if is_ajax:
#         if request.method == 'GET':
#             return JsonResponse({'context': 'Hello World!'})
#         return JsonResponse({'status': 'Invalid request'}, status=400)
#     else:
#         return HttpResponseBadRequest('Invalid request')
#
#
# def hello_world_page(request):
#     context = {}
#     return render(request, "cards/hello_world.html", context)


def input_api(request):

    is_ajax = request.headers.get('X-Requested-With') == 'XMLHttpRequest'

    if is_ajax:
        if request.method == 'GET':
            process_input = request.GET.get("input")
            if process_input:
                return JsonResponse({'context': process_input})
            else:
                return HttpResponseBadRequest('No input was given.')
        return JsonResponse({'status': 'Invalid request'}, status=400)
    else:
        return HttpResponseBadRequest('Invalid request')


# def input_view(request):
#     # you still pass the variable in here, like you access this
#     # with "/[input_view_url]/?input=hi", but it doesn't do anything.
#     # You only do this, so that the input_api can find them; specifically,
#     # in InputScript.js, where you parse the url for your parameters.
#     # I guess you weren't really meant to do it this way, but I don't understand
#     # another way you could do it.
#     context = {}
#     return render(request, "cards/input_view.html", context)


