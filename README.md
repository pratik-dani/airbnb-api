# Airbnb API

Airbnb API for listing search by place and dates, listing details and reviews as JSON: price, rating, beds and coordinates. 1 credit per call.

This repo has runnable Python, JavaScript and cURL examples for every Airbnb endpoint, MCP setup for AI agents, and real responses recorded from the API in [`samples/`](samples). The API is [Perceptlayer](https://perceptlayer.com/apis/airbnb?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api): one key for 650+ websites and 3,500+ endpoints, structured JSON, and you pay only for calls that return data.

## Quick start

1. [Sign up](https://perceptlayer.com/signup?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api) with your email. New accounts get 100 free credits, no card.
2. Create a key in the [dashboard](https://perceptlayer.com/dashboard/keys?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api) and export it: `export API_KEY=sk_live_...`
3. Run an example:

```bash
curl -s "https://api.perceptlayer.com/v1/airbnb/search?place=Paris--France&checkin=2027-01-05&checkout=2027-01-09&adults=2&currency=EUR" -H "X-API-Key: $API_KEY"
```

Response, shortened from [`samples/search.json`](samples/search.json):

```json
{
  "success": true,
  "data": {
    "place": "Paris, France",
    "results": [
      {
        "id": "1669612146929039736",
        "url": "https://www.airbnb.com/rooms/1669612146929039736",
        "title": "Apartment in Paris",
        "name": "Stylish 1-Bedroom/2-Person Apartment – Beaugrenelle",
        "subtitle": "Bright 6th-floor stay near the Eiffel Tower, with a balcony and a private entrance",
        "rating": 5,
        "review_count": 17,
        "price": {
          "amount": 714,
          "currency": "EUR",
          "nights": 4,
          "qualifier": "for 4 nights"
        },
        "price_breakdown": [
          {
            "description": "4 nights x €178.34",
            "amount": 713.37
          }
        ],
        "bedrooms": 1,
        "beds": 1,
        "bathrooms": 1,
        "latitude": 48.84223,
        "longitude": 2.29241,
        "badges": [
          "Guest favorite"
        ],
        "images": [
          "https://a0.muscache.com/im/pictures/hosting/Hosting-1669612146929039736/original/053b1768-c702-49bf-9b31-d0b00b51260b.jpeg",
          "https://a0.muscache.com/im/pictures/hosting/Hosting-1669612146929039736/original/5ca917a8-cc14-48aa-9f76-f07a991a7f7a.jpeg",
          "https://a0.muscache.com/im/pictures/hosting/Hosting-1669612146929039736/original/8212d4d8-b4f5-47b7-9b0c-5f83bcfeb804.jpeg"
        ]
      },
      {
  ...
```

## Endpoints

3 endpoints. Every successful call costs 1 credit.

| Endpoint | Request | Required parameters | Recorded response |
| --- | --- | --- | --- |
| [Listing](https://docs.perceptlayer.com/api-reference/airbnb/listing?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api) | `GET /v1/airbnb/listing` | `listing_id` | [sample](samples/listing.json) |
| [Reviews](https://docs.perceptlayer.com/api-reference/airbnb/reviews?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api) | `GET /v1/airbnb/reviews` | `listing_id` | [sample](samples/reviews.json) |
| [Search](https://docs.perceptlayer.com/api-reference/airbnb/search?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api) | `GET /v1/airbnb/search` | `place` | [sample](samples/search.json) |

Full parameter reference: [docs.perceptlayer.com](https://docs.perceptlayer.com/api-reference/airbnb/search?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api). OpenAPI: [`https://perceptlayer.com/openapi.json`](https://perceptlayer.com/openapi.json).

## What you can get

The Airbnb API returns Airbnb listing data as JSON through 3 endpoints.

- **Search:** `search` takes a `place`, with `checkin`, `checkout`, `adults`, `children`, `infants`, `pets`, `currency`, `price_max`, `room_type` (entire_home, private_room or hotel_room) and `cursor`.
- **Listings:** `listing` takes a `listing_id`, with `checkin`, `checkout` and `adults`.
- **Reviews:** `reviews` takes a `listing_id`, with `limit` and `offset`.

The recorded search for Paris (two adults, four nights, EUR) returns `results`, each with `id`, `title`, `rating`, `review_count`, `price`, `price_breakdown`, `bedrooms`, `beds`, `bathrooms`, `latitude` and `longitude`, plus `has_more` and `next_cursor`.

## Examples

### Python

[`examples/python/search.py`](examples/python/search.py)

```python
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
```

### JavaScript (Node.js 18+)

[`examples/javascript/search.mjs`](examples/javascript/search.mjs)

```js
const inDays = (n) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);

const url = new URL("https://api.perceptlayer.com/v1/airbnb/search");
url.searchParams.set("place", "Paris--France");
url.searchParams.set("checkin", inDays(30));
url.searchParams.set("checkout", inDays(34));
url.searchParams.set("adults", "2");
url.searchParams.set("currency", "EUR");

const response = await fetch(url, {
  headers: { "X-API-Key": process.env.API_KEY },
  signal: AbortSignal.timeout(60_000),
});
const body = await response.json();
if (!response.ok) throw new Error(body.error.message);

console.log("credits used:", response.headers.get("X-Credits-Used"));
console.log(JSON.stringify(body, null, 2).slice(0, 4000));
```

### cURL

[`examples/curl.sh`](examples/curl.sh) calls every endpoint with example parameters.

## Use from AI agents (MCP)

Perceptlayer runs a remote MCP server at `https://api.perceptlayer.com/mcp`. An agent finds the Airbnb endpoints with `search_endpoints`, reads their parameters with `get_endpoint` and calls them with `call_endpoint`.

Claude Code:

```bash
claude mcp add --transport http perceptlayer https://api.perceptlayer.com/mcp --header "X-API-Key: $API_KEY"
```

Cursor: [`examples/mcp/cursor.json`](examples/mcp/cursor.json). VS Code: [`examples/mcp/vscode.json`](examples/mcp/vscode.json). Claude and ChatGPT connectors can sign in with OAuth instead of a key. Setup for other clients: [docs.perceptlayer.com/ai-agents](https://docs.perceptlayer.com/ai-agents?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api).

## Use cases

- Compare nightly prices for a city and dates
- Track a set of listings' prices and ratings over time
- Analyse reviews for a listing or a neighbourhood
- Map listings with their coordinates

## Pricing

- 1 credit per successful call. Invalid parameters, empty results, rate limits and source outages cost nothing; the `X-Credits-Used` header reports each call's cost.
- 100 free credits on signup, no card.
- Prepaid packs, no subscription: from $15 for 10,000 credits ($1.50 per 1,000 calls) down to $0.60 per 1,000. Credits last 12 months. [Pricing](https://perceptlayer.com/pricing?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api).

## FAQ

#### How much does the Airbnb API cost?

Each successful call costs one credit. New accounts get free credits to start, and credit packs bring the price down as you scale.

#### Can I filter by room type or price?

Yes. `search` takes `room_type` (entire_home, private_room or hotel_room) and `price_max`.

#### What format are responses in?

Every endpoint returns JSON, with no HTML parsing on your side.

## More website APIs

Same key, same JSON conventions: [AliExpress](https://github.com/pratik-dani/aliexpress-api) · [Amazon](https://github.com/pratik-dani/amazon-api) · [Zillow](https://github.com/pratik-dani/zillow-api) · [Google Maps](https://github.com/pratik-dani/google-maps-api) · [Google Flights](https://github.com/pratik-dani/google-flights-api) · [Booking.com](https://github.com/pratik-dani/booking-api) · [Indeed](https://github.com/pratik-dani/indeed-api) · [Walmart](https://github.com/pratik-dani/walmart-api) · [Trustpilot](https://github.com/pratik-dani/trustpilot-api) · [Google Trends](https://github.com/pratik-dani/google-trends-api) · [Google Finance](https://github.com/pratik-dani/google-finance-api) · [Trainline](https://github.com/pratik-dani/trainline-api). All 650+ websites and 3,500+ endpoints: [perceptlayer.com/apis](https://perceptlayer.com/apis?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api).

## License

The examples in this repo are MIT licensed. Calls go to the Perceptlayer API under its [terms](https://perceptlayer.com/legal/terms?utm_source=github&utm_medium=referral&utm_campaign=airbnb-api).
