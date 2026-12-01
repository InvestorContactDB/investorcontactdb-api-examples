"""Read one page of published firms from InvestorContactDB."""
import json
import os
import re
import sys
import uuid
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import HTTPRedirectHandler, Request, build_opener


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def search_firms(country, cursor=None, idempotency_key=None):
    if not re.fullmatch(r"[A-Z]{2}", country):
        raise ValueError("Provide a two-letter country code.")
    key = os.environ.get("INVESTORS_API_KEY", "")
    if not key.strip() or any(c in key for c in "\r\n"):
        raise ValueError("Set INVESTORS_API_KEY.")
    query = {"country": country, "limit": 5}
    if cursor:
        query["cursor"] = cursor
    request = Request("https://investorcontactdb.com/api/v1/firms?" + urlencode(query),
                      headers={"Authorization": "Bearer " + key,
                               "Idempotency-Key": idempotency_key or str(uuid.uuid4())})
    with build_opener(NoRedirect()).open(request, timeout=30) as response:
        return json.load(response)["data"]


if __name__ == "__main__":
    try:
        print(json.dumps(search_firms(*sys.argv[1:]) if sys.argv[1:] else search_firms("US"), indent=2))
    except HTTPError as error:
        sys.exit("InvestorContactDB returned HTTP %d." % error.code)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
