#!/usr/bin/env python3
"""
CertTracker founder outreach to Kevin Slattery (bERGELECTRIC) via Hostinger SMTP.

Why this exists: Hostinger webmail is blocked by a repeating Cloudflare
"Verify you are human" checkbox that resists automated solving. Per the user's
standing rule (tool-based workaround before asking him to log in manually),
this sends directly through Hostinger's SMTP server, bypassing webmail entirely.

Credentials are NEVER stored here. Fill HT_USER and HT_PASS from the Secure
Vault at delivery time (the vault holds the Hostinger webmail login; the
webmail password IS the mailbox password for hello@getcerttracker.com).

SMTP settings verified 2026-10-18 against public Hostinger docs:
  host smtp.hostinger.com, port 465 (implicit TLS), auth = full email address.

Usage:
  HT_USER='hello@getcerttracker.com' HT_PASS='<from vault>' python3 send-kevin-slattery.py
  HT_USER=... HT_PASS=... python3 send-kevin-slattery.py --dry-run   # prints message, no send

The message is final-draft quality, but per the email rules the EXACT text
must be shown to Subodh and approved before the send runs.
"""

import os
import smtplib
import sys
from email.message import EmailMessage

SMTP_HOST = "smtp.hostinger.com"
SMTP_PORT = 465  # implicit TLS (recommended); fallback 587 + STARTTLS

SENDER = "hello@getcerttracker.com"
RECIPIENT = "kslattery@bergelectric.com"
SUBJECT = "Quick hello from the founder of CertTracker"

BODY = """Hi Kevin,

I'm Subodh, the founder of CertTracker. I noticed you signed up for a trial for bERGELECTRIC — welcome aboard.

Wanted to personally check in: is there something specific you're hoping CertTracker will handle for your team? A lot of construction teams use us to track OSHA certs, licenses, and training renewals so nothing expires without anyone noticing.

If you've got a spreadsheet of employees or certifications, send it over and I'll import it for you free within 24 hours — saves you the setup work entirely.

And one honest question: if you decide to stay, would the Starter plan ($49/mo, up to 50 employees) or Pro ($99/mo) fit your team better?

No pressure either way — just hit reply and tell me what you need.

Best,
Subodh
Founder, CertTracker
hello@getcerttracker.com
"""


def build_message() -> EmailMessage:
    msg = EmailMessage()
    msg["From"] = f"Subodh, CertTracker <{SENDER}>"
    msg["To"] = RECIPIENT
    msg["Subject"] = SUBJECT
    msg.set_content(BODY)
    return msg


def main() -> int:
    dry_run = "--dry-run" in sys.argv
    msg = build_message()

    if dry_run:
        print("===== DRY RUN — message that would be sent =====")
        print(msg)
        print("===== END =====")
        return 0

    user = os.environ.get("HT_USER")
    password = os.environ.get("HT_PASS")
    if not user or not password:
        print("ERROR: set HT_USER and HT_PASS (from Secure Vault) before running.",
              file=sys.stderr)
        return 2

    # Port 465 = implicit TLS; try 587/STARTTLS as fallback if 465 fails.
    last_err = None
    for port, use_tls in ((465, True), (587, False)):
        try:
            if use_tls:
                server = smtplib.SMTP_SSL(SMTP_HOST, port, timeout=30)
            else:
                server = smtplib.SMTP(SMTP_HOST, port, timeout=30)
                server.starttls()
            with server:
                server.login(user, password)
                server.send_message(msg)
            print(f"SENT via {SMTP_HOST}:{port} — From {SENDER} to {RECIPIENT}")
            print(f"Subject: {SUBJECT}")
            return 0
        except Exception as e:  # noqa: BLE001 — report, then try fallback port
            last_err = e
            print(f"Port {port} failed ({type(e).__name__}: {e}); trying fallback...",
                  file=sys.stderr)

    print(f"ERROR: all SMTP attempts failed. Last error: {last_err}", file=sys.stderr)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
