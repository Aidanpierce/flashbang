from django.shortcuts import render
from django.contrib.auth import login, authenticate
from django.http import HttpResponse, HttpResponseBadRequest
# Create your views here.

def login_endpoint(request):
    username = request.POST("username")
    password = request.POST("password")

    if request.POST:
        print("tis post")
    elif request.GET:
        print("tis a get")
    else:
        print("Tis something else")

    user = authenticate(request, username=username, password=password)
    if user is not None:
        login(request, user)
        print("Successful login!")
        return HttpResponse("Successful Login!")
    else:
        return HttpResponseBadRequest("Login Failed, no account with username: " + username + " and password: " + password)
