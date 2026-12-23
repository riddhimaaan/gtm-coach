# Restrictions and errors

Use this when something has stopped working. **Find out which kind of problem it is before suggesting a fix.**

## First question: is it LinkedIn or the tool?

Ask the user to open linkedin.com themselves (normal browser, by hand) and say what they see.

| What they see | It is probably | Go to |
|---|---|---|
| LinkedIn works normally. The tool shows an error or "Not connected" | A tool connection problem | "Tool connection problems" below |
| LinkedIn works, but invites will not send | The weekly invite limit | "Invite limit" below |
| LinkedIn shows a warning about unusual or automated activity | A warning or temporary restriction | "Restricted for automated activity" below |
| LinkedIn asks for ID before they can get in | An identity check | "Identity check" below |
| LinkedIn says the account is restricted with no end date | A permanent restriction | "Permanent restriction" below |

PhantomBuster gives the same advice: sort the problem first, because "treating session friction like a full restriction wastes time". [Vendor: PhantomBuster]

## Invite limit reached

**What LinkedIn says** [Official]
- The restriction "typically lasts one week".
- "Withdrawing pending invitations will not remove the restriction."
- "You cannot buy or acquire more invitations while restricted."
- "LinkedIn cannot remove or shorten the wait period."
- LinkedIn Support cannot tell you the reason.

**What to try** [Official]
- First restriction: "Wait a few hours, then try again."
- Several in one day: "Wait a few days, then try again."
- Too many unanswered invites: "Wait for up to one month before attempting to send another invitation."

**What to tell the user**
- This is the mildest kind. Everything else on the account still works.
- Use the week to message people who already accepted.
- When it lifts, restart lower than before. Look at acceptance rate and pending invites, see `08-staying-safe.md`.
- Do not switch tools or add accounts to get round it. That is how a mild limit becomes a real restriction.

**In HeyReach** this shows as a snowflake ❄️ ("Cooldown Mode"). HeyReach stops invites from that sender until Monday. It cannot be removed. [HeyReach]

## Restricted for automated activity

**What LinkedIn asks** [Official]
1. "Review and disable the software or extension that automates activities."
2. The account "will then automatically be re-enabled at the time specified on the suspension notification."
3. Change the password.
4. If you think it is a mistake, contact LinkedIn for a second look.

**What tool makers suggest after it lifts**
- HeyReach: pause that sender's campaigns for at least one week, follow every instruction LinkedIn shows, reconnect, then **halve** the daily limits and raise them slowly. [HeyReach]
- inDeal: after a warning wait 2 to 3 days. After a restriction wait until it lifts, then 2 to 3 more days, use LinkedIn lightly by hand, and restart with one tool only. [Video 18-YUsTGBo4 5:22, vendor]
- PhantomBuster: after early warning signs, cut volume by 20 to 30% and hold for 3 to 5 days. [Vendor: PhantomBuster]

**Be honest about the choice.** LinkedIn's instruction is to stop using the tool. Going back to automation after a restriction means a second strike is more likely, and "repeated suspensions may result in permanent restriction". [Official] Ask the user whether this profile is worth that. Often the right answer is to move this account to by-hand work.

## Identity check

**What LinkedIn says** [Official]
- LinkedIn uses a company called Persona. It asks for "a valid and unexpired government issued ID, driver's license, or passport", and sometimes a selfie.
- A smartphone is needed to take the photo.
- LinkedIn receives the result, full name, year of birth, location, and a copy of the ID with only name and face showing. It is "generally permanently deleted within 14 days".
- There are other ways to recover if the user will not send ID. The help page lists them.

**What to tell the user**
- Only the real owner can do this. No tool or support team can do it for them. [HeyReach]
- A changed proxy country "often starts an identity check". Check the proxy country matches where the owner really is. [HeyReach]
- If the profile is not a real person, this is where it ends. Do not help get round the check.
- Timings for review are not published. Reports online range from 2 days to much longer. [Web search, anecdotes only]

## Permanent restriction

- The only route is LinkedIn's own appeal. [Video 18-YUsTGBo4 2:15]
- Keep the appeal short and factual: what happened, that tools are now off, that they will follow the rules. [Vendor: PhantomBuster]
- **Do not open a new account.** One account per person is the rule, and a new one can be banned too. [Official; Vendor: PhantomBuster; Video 18-YUsTGBo4 6:02]
- Help the user plan around it: email, phone, a colleague's real profile by hand.

## The warning ladder (one vendor's view)

inDeal describes four levels. LinkedIn does not publish these. [Video 18-YUsTGBo4 2:15, vendor]

| Level | What happens | How long |
|---|---|---|
| 1. Warning | Notice of unusual activity, or more security checks | Nothing blocked |
| 2. Limit reached | Weekly invites used up. One feature blocked | Up to 7 days |
| 3. Temporary restriction | Sometimes with an identity check | Usually 24 to 48 hours. If repeated, 1 to 2 weeks |
| 4. Permanent | No end date | Appeal only |

## Three things never to do after a warning

1. Carry on as before.
2. Switch to another tool to get round it.
3. Create a new profile.

[Video 18-YUsTGBo4 6:02; agrees with Official]

## Tool connection problems (HeyReach)

These are from HeyReach's help centre, read 23 Dec 2026. Menu names change, so check the live article.

### What the status means

| Status | Meaning | What to do |
|---|---|---|
| Connecting | Logging in. Takes seconds to 15 minutes | Wait 15 minutes. After 30, contact support |
| PIN required | LinkedIn sent a 6-digit code | Click Enter PIN and type the newest code |
| PIN expired | Code typed too late | Get a new one. Email and SMS codes last 15 minutes, app codes 30 seconds |
| Wrong credentials | Email or password does not match | Use the **primary** email shown in LinkedIn settings |
| Syncing | Loading account data. Up to 15 minutes | Wait |
| Not synced | Login worked, sync failed | Click Re-sync |
| Available / In x campaigns | Working | Nothing |
| Not connected | LinkedIn ended the session | See below |
| Inactive seat | A billing change | Check the plan |

### "Not connected" or keeps disconnecting

HeyReach lists these causes:

- The owner logged out of LinkedIn, logged in on another device, or changed the password (cookie method)
- Several LinkedIn accounts were connected from one browser
- Another automation tool is using the same account
- The custom proxy changed or failed. HeyReach accepts HTTP and HTTPS proxies, not SOCKS5
- Company IT software logs people out on a schedule
- Someone used the account by hand while a campaign was running

**HeyReach's fix:** connect with login details plus a 2FA secret key, so it can log back in by itself. See `06-connecting-accounts.md` for what that means and what the user is handing over.

### Other common ones

| Problem | Likely cause | Fix |
|---|---|---|
| "Connecting" then "Not connected" every time | LinkedIn wants an identity check | Owner logs in to linkedin.com and completes it |
| CAPTCHA again and again | LinkedIn is watching the account | Lower the daily limits |
| Wrong PIN several times | LinkedIn blocks the attempt | Wait 1 to 2 hours |
| Fewer invites sent than the daily limit | Shared limit across campaigns, short working hours, Cooldown, a hidden "Lock", or no leads left | Check each in that order |
| Leads accepted but got no message | The wait after the invite was too short (1 day) | Set the wait to 7 to 12 days |
| Disconnecting a sender | It removes the sender from campaigns and fails its in-progress leads | Prefer Re-connect over Disconnect |

**Only the account owner can complete LinkedIn's checks** (PIN, CAPTCHA, identity). HeyReach support cannot. Neither can Claude.

## If the user wants Claude to fix it hands-on

- Inside the tool's own site (HeyReach settings, limits, proxy form): fine, with permission.
- On linkedin.com: guide the user and let them click. See `00-how-to-answer.md`.
- Passwords, PINs, 2FA keys and ID photos: the user types or uploads these. Claude does not ask for them in chat.
