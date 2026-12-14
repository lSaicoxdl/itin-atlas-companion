# ITIN Atlas Companion (v1.1.0)

100% local, open-source Chrome/Edge/Brave companion extension built for **[ITIN Atlas](https://itin-atlas.pages.dev/)**.

## Important: How It Works (Why the Bank Page Looks Unchanged)
- **Always launch the bank portal from the extension popup** (do not navigate manually).
- **The bank's form will still look identical and say `SSN`.** Look for the **dark green floating badge in the top-right corner** (active for **5 minutes**) confirming the helper is armed.
- **Type your 9-digit ITIN (`9XX...`) directly into the `SSN` field** and submit—the extension handles the ITIN rewrite/bypass locally under the hood.

## What Each Button Does
1. **Chase Online Banking (ITIN):** Does *not* open a Chase checking account online with an ITIN (checking requires a branch visit). Covers two online-banking login flows: **(a) Cardless** profile creation, or **(b) Carded Enrollment** after you're approved for a Chase card (`ssn → tin`).
2. **Chase Pre-Approval (Soft Pull):** Enter your 9-digit ITIN in the SSN field; rewrites `SSN → ITIN` on submit.
3. **Bank of America Pre-Qualification (6 Cards):** Bypasses BofA's frontend block on numbers starting with `9` so your real ITIN goes through for soft-pull pre-qual.
4. **Credit.com ITIN Sign-Up:** Adapts `app.credit.com/sign-up` to accept `9XX` ITINs.
5. **Capital One Forced USPS Address:** Saves your exact residential USPS address (Personal or Business) so Capital One's validator doesn't alter or reject it.
6. **Alliant CU Local Analyzer & Cancellation:** Inspects your open Alliant application locally in your browser and lets you cancel it cleanly.

## What's New in v1.1.0
- Built-in **📖 Step-by-Step Guide** modal explaining every button in English & Spanish.
- Clearer on-page floating badges on Chase & Bank of America reminding you to enter your 9-digit ITIN into the SSN field.
- Lightweight **🔄 Check Updates** checker against `https://itin-atlas.pages.dev/downloads/companion-latest.json` (zero tracking, zero personal data sent).

## Installation & Updating (Unpacked)
1. Download the latest package from **[ITIN Atlas](https://itin-atlas.pages.dev/downloads/itin-atlas-companion-latest.zip)**.
2. Unzip it into a fixed folder on your computer (when updating, overwrite the files in the same folder).
3. Open `chrome://extensions/` in Chrome, Edge, or Brave and enable **Developer mode** (top-right).
4. Click **Load unpacked** and select the `itin-atlas-companion` folder (or click **↻ Reload** when updating).
