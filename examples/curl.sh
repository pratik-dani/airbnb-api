#!/usr/bin/env bash
# Every Airbnb endpoint with example parameters. Each successful call costs 1 credit.
# Travel dates were set when this file was generated: move them forward if they have passed.
#
#   export API_KEY=sk_live_...
#   bash examples/curl.sh

set -euo pipefail

# Listing
curl -s "https://api.perceptlayer.com/v1/airbnb/listing?listing_id=18648717&checkin=2027-01-05&checkout=2027-01-09&adults=2" -H "X-API-Key: $API_KEY"

# Reviews
curl -s "https://api.perceptlayer.com/v1/airbnb/reviews?listing_id=18648717&limit=10" -H "X-API-Key: $API_KEY"

# Search
curl -s "https://api.perceptlayer.com/v1/airbnb/search?place=Paris--France&checkin=2027-01-05&checkout=2027-01-09&adults=2&currency=EUR" -H "X-API-Key: $API_KEY"
