"""Read-only diagnostics for the official Redbubble script, without executing it."""
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from hashlib import sha256

URL = "https://www.redbubble.com/assets/external_portfolio.js"

def main():
    try:
        with urlopen(Request(URL, headers={"User-Agent": "EdenPractical-WidgetVerification/1.0"}), timeout=20) as response:
            data = response.read(512 * 1024 + 1)
            print("HTTP status:", response.status)
            print("Final host:", urlsplit(response.geturl()).hostname)
            print("Content type:", response.headers.get("Content-Type"))
            print("Response bytes:", len(data))
            if len(data) > 512 * 1024:
                raise ValueError("Response exceeds inspection limit")
            print("SHA256:", sha256(data).hexdigest())
            print("Expected constructor present:", b"RBExternalPortfolio" in data)
    except HTTPError as exc:
        print("HTTP error:", exc.code)
    except URLError as exc:
        print("Network error:", type(exc.reason).__name__)
    except TimeoutError:
        print("Network timeout")

if __name__ == "__main__":
    main()
