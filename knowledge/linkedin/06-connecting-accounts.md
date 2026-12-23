# Connecting a LinkedIn account to a tool

This is the step where the user hands a tool the keys to their profile. Go slowly.

## What "connecting" really means

A cloud tool logs in to LinkedIn **as the user**, from its own server. To do that it needs one of:
- the user's LinkedIn email and password, or
- the user's session cookies (a copy of "already logged in"), or
- both of the above plus a 2FA key, so it can log back in alone.

LinkedIn names exactly this as the mark of a banned tool: it "asks you to directly share your LinkedIn login credentials or pass session tokens". [Official] The User Agreement also bans "sharing log-in credentials or copying cookies". [Official]

So tell the user plainly what they are handing over, then let them decide.

## The methods (HeyReach's, read 23 Dec 2026)

Other tools work in similar ways. Menu names change, so open the tool's current help page before walking anyone through it.

| Method | What the user gives | For | Against |
|---|---|---|---|
| **Cookies** | A copy of their browser's LinkedIn session, exported with a Chrome extension called Cookie-Editor | No password shared. HeyReach calls it "the preferred way" | Shorter sessions. Breaks if they log out, change password, change 2FA, or log in elsewhere. Chrome only |
| **Login details** | LinkedIn email and password | Longer sessions | The tool holds the password. HeyReach says it is hashed |
| **Login details + 2FA secret key** ("infinite login") | Email, password, and the 2FA setup key | The tool can log back in by itself. Fewest disconnects | The tool holds everything needed to enter the account |

[HeyReach]

- Videos also show a "login with extension" option in HeyReach. [Video 5eJpsKv2Hco 1:00] The help article we read lists cookies and login details. The options may have changed, so check the live screen.
- HeyReach's own sources disagree on which to use: the help page prefers cookies, its troubleshooting page says switch to login details plus a 2FA key if the account keeps disconnecting. [HeyReach]

### What a 2FA secret key is

- It is **not** the 6-digit code from the authenticator app.
- It is the setup code LinkedIn shows once, when two-step verification is switched on.
- If the user did not save it, HeyReach's guide says to turn 2FA off and on again to get a new one. [HeyReach]
- Giving it to a tool means the tool can produce login codes forever. Explain that before they do it.

### How to help choose

- **Wants to share the least:** cookies. Accept more reconnects.
- **Tired of disconnects, accepts the trade:** login details plus 2FA key.
- **Not their own account** (employee or client): the owner does the connection themselves, on their own computer. Nobody sends passwords over chat or email.

## Steps, in order (HeyReach, login details method)

1. In HeyReach open **LinkedIn accounts**, click **Connect account**, choose the method.
2. Enter the LinkedIn email and password. Use the **primary** email on the LinkedIn account. The 2FA key is optional.
3. Choose the **inbox privacy** setting. Pick "only conversations started from HeyReach" if teammates will see the inbox, so private messages stay private. [Video 5eJpsKv2Hco 1:00; Video DHnf246o1aw 2:01]
4. Choose the **proxy country**. Pick the country the owner really is in.
5. Click **Connect account**. It can take up to 10 minutes.
6. If LinkedIn sends a PIN, click **Enter PIN** and type it. Email and SMS codes last 15 minutes, app codes 30 seconds.
7. Status goes to **Syncing**, then **Available**.
8. Go straight to **Configure limits** and set them low. Do not launch at defaults. See `03-limits.md` and `04-warm-up.md`.

[HeyReach]

For the cookie method: install Cookie-Editor in Chrome, log in to LinkedIn, export cookies as JSON, paste into HeyReach, confirm. [HeyReach]

If anything fails, see `09-restrictions-and-errors.md`.

## Location and proxies

**Why location matters.** LinkedIn sees where each login comes from. A location that jumps around looks like a stolen account. HeyReach compares it to a bank card used in three countries in one day. [HeyReach blog]

**The rule:** the tool's IP should be in the **same country the owner really logs in from**, and should not change.

- HeyReach: "The best practice is to choose the proxy that matches your geographical real-time location." [HeyReach]
- A changed proxy country "often starts an identity check". [HeyReach]
- A cloud tool with no IP in your country moves from medium to high risk. [Video 5CJRwUqJZKE 26:12, vendor]
- An assistant logging in with your details from another country can flag the account. [Video 5CJRwUqJZKE 27:13]

**Check it:** in LinkedIn go to Settings, then Sign in & security, then "Where you're signed in". The owner will see their phone, their laptop, and the tool. A few entries are normal. [Video Cgx8HVnGOdY 50:07] An entry in an unexpected country is the thing to look for.

**Bringing your own proxy (HeyReach):**
- HeyReach does not sell them. The user buys one.
- HeyReach says mobile proxies are best, and one account uses about 600 to 800 MB a month.
- It lists IP Royal and Bright Data as tested sellers.
- HTTP and HTTPS only, not SOCKS5.
- To set it: LinkedIn Accounts, three-dot menu, **Configure proxy**, enter host, port, username, password, click **Verify proxy**, then **Update proxy**.

[HeyReach]

Most single users do not need their own proxy. Changing a working proxy can itself trigger a check. Ask why they want one.

**When a proxy question is really about something else.** Proxies and anti-detect browsers are also how people hide rented or fake accounts. If the user is asking how to make accounts look like they belong to different people in different places, see `01-rules-and-risk.md`.

## Connecting Sales Navigator

In HeyReach it is a separate step: three-dot menu on the account, then **Connect Sales Navigator**. [Video 5eJpsKv2Hco 2:00] The help centre has a cookie-based guide for it. Needed for Sales Navigator imports and InMail steps.

## Team and client accounts

- Each person connects **their own** account, from their own computer, and enters their own PIN.
- Connecting several LinkedIn accounts from one browser drops sessions. HeyReach: "Connect each account from its owner's computer, or from its own Chrome profile that stays logged in." [HeyReach]
- The owner must stay reachable. "Only the LinkedIn account owner can complete a LinkedIn identity check." [HeyReach]
- Give helpers the least access they need. A person who only answers replies can get inbox access only. [Video DHnf246o1aw 18:04]
- For agencies: one workspace per client, so clients cannot see each other. See `07-heyreach-setup.md`.

## After connecting: habits that keep the session alive

- Do not log out of LinkedIn in that browser (cookie method).
- Do not change the LinkedIn password or 2FA settings without planning to reconnect.
- Do not use the account by hand right after connecting, or heavily while a campaign runs. [HeyReach]
- Do not connect a second tool.
- Turn on the tool's email alerts for disconnects. [Video 5eJpsKv2Hco 22:02]

Note the tension: HeyReach says not to use the account by hand during campaigns. Other sources say an account with no human activity looks like a bot. [Video yQTooi7yY7c 1:00] A fair reading: normal light use by the owner (reading, posting, replying) is fine. Sending extra invites and bulk messages by hand on top of the tool is not. [Ours]

## If the user wants Claude to do it for them

| Step | Who does it |
|---|---|
| Opening the tool's site, clicking through its setup, setting limits and working hours | Claude can, with permission |
| Typing the LinkedIn password, PIN, or 2FA key | The user, always |
| Anything on linkedin.com (turning on 2FA, exporting cookies, checking sign-ins) | Claude guides, the user clicks |
| Completing a CAPTCHA or identity check | The user, always |

Never ask the user to paste a password, cookie file, PIN or 2FA key into the chat.

## Never do this

- Never skip explaining what is being handed over.
- Never help connect an account whose owner has not agreed.
- Never pick a proxy country to make an account look like it is somewhere it is not.
- Never launch a campaign in the same sitting at default limits.
