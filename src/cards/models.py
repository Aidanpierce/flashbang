from django.db import models
from django.utils import timezone
from datetime import timedelta
from django import forms
from captcha.fields import CaptchaField
# Create your models here.
import django.contrib.auth.models

# class User(django.contrib.auth.models.User):
#     def __str__(self):
#         return self.username
# is this really right?

class Deck(models.Model):
    name = models.CharField(max_length=200)
    user = models.ForeignKey(django.contrib.auth.models.User, on_delete=models.CASCADE, default=0)

    def __str__(self):
        return self.name


class Card(models.Model):
    deck = models.ForeignKey(Deck, on_delete=models.CASCADE)
    question_text = models.TextField()
    answer_text = models.TextField()
    add_date = models.DateTimeField("date added")
    last_check_date = models.DateTimeField("last check date")
    num_checks = models.IntegerField("amount of times the card has been checked", default=0)

    def __str__(self):
        return self.question_text

    def recently_checked(self):
        # has the user checked this in the past day?
        return (timezone.now() - timedelta(days=1)) <= self.last_check_date <= timezone.now()
