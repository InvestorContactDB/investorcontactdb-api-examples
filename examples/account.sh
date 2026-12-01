#!/bin/sh
set -eu
: "${INVESTORS_API_KEY:?Set INVESTORS_API_KEY}"
curl --fail-with-body --silent --show-error --max-time 30 \
  --header "Authorization: Bearer ${INVESTORS_API_KEY}" \
  https://investorcontactdb.com/api/v1/account
