import datetime

from django.utils import timezone
from django.test import TestCase
from django.urls import reverse
from .models import Card


class CardModelTests(TestCase):
    def test_was_checked_recently_with_future_date(self):
        """
        recently_checked() returns False for check dates
        in the future.
        """
        time = timezone.now() + datetime.timedelta(days=30)
        test_card = Card(last_check_date=time)
        self.assertIs(test_card.recently_checked(), False)

    def test_was_checked_recently_with_old_date(self):
        """
        recently_checked() returns False for check dates
        far in the past.
        """
        time = timezone.now() - datetime.timedelta(days=30)
        test_card = Card(last_check_date=time)
        self.assertIs(test_card.recently_checked(), False)

    def test_was_checked_recently_with_recent_date(self):
        """
        recently_checked() returns True for check dates
        in the past day.
        """
        time = timezone.now() - datetime.timedelta(hours=12)
        test_card = Card(last_check_date=time)
        self.assertIs(test_card.recently_checked(), True)

