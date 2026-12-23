# Staying safe once it is running

Nothing here makes automation allowed or risk-free. These habits lower the chance of a restriction. See `01-rules-and-risk.md`.

## How LinkedIn spots automation (as far as anyone outside knows)

LinkedIn does not explain this. What follows is what tool makers and practitioners say. They agree on the big picture: **it is a score built from many signals, not one trigger.** [Video O8b7rnicLYs 2:00; Video d5d1Bi3tiTA 4:02]

| Group | Signals named |
|---|---|
| **How people react to you** | Invites ignored, left pending or marked as spam. Replies or no replies |
| **Volume and rhythm** | Sudden jumps. Perfectly even timing. Activity at odd hours. All actions in one burst |
| **Where and what you log in from** | Country and IP changing. Same session in two places. A device that does not match the usual one |
| **What is in the browser** | Known automation extensions |
| **What you send** | The same text to many people. Links in first messages |
| **The account itself** | New, empty, few connections, no posts |

LinkedIn confirms the first group: restrictions follow when you send "many invitations within a short amount of time" or "many of your invitations have been ignored, left pending, or marked as spam". [Official]

So fixing one thing (a better proxy, slower sending) does not make a bad list safe.

## The one number to watch: acceptance rate

Acceptance rate = invites accepted ÷ invites sent.

| Rate | Reading | Source |
|---|---|---|
| Under 20% | Weak. Slow down now | Sekta; HeyReach says keep above 20%; Web Insights |
| 20 to 35% | Acceptable | Sekta |
| 30% and up | Healthy | inDeal, PhantomBuster, Leadeth |
| 21% | Average across HeyReach campaigns | HeyReach, vendor data |

[Video Ka37klVJprA 2:00; HeyReach; Video 2aLEiBXNSpg 10:03; Video 18-YUsTGBo4; Vendor: PhantomBuster; Video qI4uWVp06Ag 13:02]

Markets differ. One practitioner sees around 20% for e-commerce and 35 to 45% for agencies and software. [Video Cgx8HVnGOdY 67:09]

**If it drops: do not send more. Send fewer, and fix the cause.**
1. The list (wrong people, or people who never use LinkedIn)
2. The profile (see `02-accounts.md`)
3. The note, if one is used

"If your acceptance rate drops, don't send more invitations. Stop and fix one or two things." [Video Ka37klVJprA 2:00]
PhantomBuster: below 30%, cut volume by 25 to 50%. [Vendor]

## Weekly health check (10 minutes)

Do this for each sender, every week.

| Check | Good | Act if |
|---|---|---|
| Acceptance rate, last 7 days | Above 30% | Under 20%, or falling for two weeks |
| Pending invites | Old ones withdrawn | Hundreds waiting. Withdraw those older than 2 to 3 weeks |
| Warnings on linkedin.com | None | Any warning, CAPTCHA or PIN request out of the blue |
| Tool status | Connected, no ❄️ | Disconnects, or the weekly limit hit |
| Invites sent this week | At or under plan | Over 100, or a big jump on last week |
| Replies answered | Within a day | Replies sitting unanswered |
| Other tools on the account | None | Anything else connected or installed |

HeyReach's agency guide says restricted senders usually showed warning signs for about a week first: acceptance drifting down, pending invites piling up, activity creeping higher. [HeyReach blog] The check exists to catch that week.

## The rules

**1. One tool per account.** Remove every other automation tool and extension. [Video 18-YUsTGBo4 3:02; HeyReach]

**2. Manual counts too.** Invites sent by hand use the same weekly budget. [Video 18-YUsTGBo4 3:02]

**3. Slow and steady.** No jumps. Roughly the same number each working day. [Video LgcT0Lo3m14 7:02] Stay 5 to 10% under whatever the account's limit turns out to be. [Same video 8:02]

**4. Working hours, in the sender's time zone, spread through the day.** "Don't just send 50 connection requests at 9:00 a.m. every single morning." [Video 5CJRwUqJZKE 29:13]

**5. Same country, every time.** See `06-connecting-accounts.md`.

**6. Clean list.** The better the fit, the more people accept. "A high acceptance rate is the best protection." [Video 18-YUsTGBo4 3:02]

**7. Vary the wording.** Rotate a few versions of each message. [Video 5CJRwUqJZKE 29:13] Do not send one identical pitch to dozens of people.

**8. No link in the first message.** One agency saw a lead's screenshot of their link flagged, and now asks first: "can I send you a link?" [Video L1qe3P_GIus 37:10]

**9. Withdraw old invites.** See `03-limits.md`.

**10. Stop on reply, and answer fast.** A person replies, not the sequence. Leadeth says within 24 hours. [Video 5CJRwUqJZKE 29:13]

**11. Keep the profile alive.** Real photo, clear headline, some recent posts. An account that only sends invites and never does anything else looks like a bot. [Video 5CJRwUqJZKE 8:09; Video yQTooi7yY7c 1:00]

**12. Do not hammer people.** Following up "too soon or too aggressively" gets you reported. [Video Cgx8HVnGOdY 55:07] Spam reports hurt more than volume does.

## What to automate and what not to

One vendor's traffic-light list, which is a sensible default [Video 5CJRwUqJZKE 16:10]:

| Zone | Actions |
|---|---|
| Lower risk to automate | Building lists from searches, profile visits, invites, follow-up sequences |
| Automate with care | First message after acceptance, InMail, likes and comments |
| Keep human | Replies to real conversations, objections, pricing, anything after a call is booked, endorsements and recommendations |

Grinfi adds: switch automated profile views off. Others use a profile view as a gentle first step. [Video yCyxAo5G5ZI 6:01; Video qI4uWVp06Ag 7:01] Sources disagree. If in doubt, leave it off.

## Running several senders

- Start with one. Add the next only when the first has run cleanly for a few weeks.
- Each sender gets their own limits, warm-up and health check. A strong account and a new one should not share settings.
- Do not let two senders message the same person. Use the exclusion settings. See `07-heyreach-setup.md`.
- Keep a simple sheet: sender, owner, date connected, daily limit, acceptance rate, pending invites, last warning.
- Compare senders. If one has much lower acceptance on the same list, look at that profile. [Video Cgx8HVnGOdY 69:09]
- When a sender shows warning signs, pause **that** sender. Do not move its volume onto the others.

## Things people believe that are not proven

| Belief | What we know |
|---|---|
| "A paid plan protects you" | Not proven. "Sales Navigator users aren't immune" [Video d5d1Bi3tiTA 6:02] |
| "Cloud tools are safe, extensions are not" (or the reverse) | Vendors argue both. See `05-tools.md` |
| "A good proxy makes it safe" | PhantomBuster argues the proxy is not the main safety control, and that a dedicated one does not make high volume safe [Vendor, from a search summary of its blog] |
| "SSI score sets your limit" | Several sources say a higher SSI allows more invites. LinkedIn has not said so |
| "Verified accounts get restricted less" | One practitioner's view [Video LgcT0Lo3m14 0:01] |
| "Hitting the weekly limit is harmless" | One source says "no issue whatsoever". Another says hitting it weekly stops the limit growing [Video Cgx8HVnGOdY 44:06; Video LgcT0Lo3m14 8:02] |
| "LinkedIn never deletes accounts" | One agency owner says so. LinkedIn says repeated suspensions can be permanent [Video L1qe3P_GIus 40:11; Official] |

Say "this is not proven" when a user repeats one of these.

## Never do this

- Never respond to low results by raising volume.
- Never tell the user their setup is safe because they followed these rules.
- Never suggest tricks to look more human (fake conversations between accounts, filler connections). Real activity only.
