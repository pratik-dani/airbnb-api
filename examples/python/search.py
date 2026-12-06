"""Airbnb API: search (/v1/airbnb/search).

    pip install requests
    API_KEY=sk_live_... python search.py
"""
import json
import os
from datetime import date, timedelta

import requests


def in_days(n):
    return (date.today() + timedelta(days=n)).isoformat()


params = {
    "place": "Paris--France",
    "checkin": in_days(30),
    "checkout": in_days(34),
    "adults": "2",
    "currency": "EUR",
}

response = requests.get(
    "https://api.perceptlayer.com/v1/airbnb/search",
    params=params,
    headers={"X-API-Key": os.environ["API_KEY"]},
    timeout=60,
)
if not response.ok:
    raise SystemExit(response.json()["error"]["message"])

print("credits used:", response.headers["X-Credits-Used"])
print(json.dumps(response.json(), indent=2)[:4000])
