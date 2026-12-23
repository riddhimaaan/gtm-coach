# Infrastructure: domains, mailboxes, DNS, warm-up

## The idea behind all of it

Inbox providers ask one question: **"Can we trust this sender?"**

Trust is built from the IP address, then the domain, then the mailbox. It takes weeks to build and days to lose.
Every rule below protects trust, or limits the damage when one part loses it. [Video 0:26–0:36]

## Domains

- **Never send cold email from your main domain.** If it gets a bad name, your invoices and client emails suffer too.
- Buy separate domains close to your brand: `getbrand.com`, `trybrand.com`. Prefer `.com`.
- Point each one to your main website, so people who look you up find you.
- **Age:** wait at least 30 days before sending. 60 to 90 is better. [Video 0:36]
- Start warming the mailboxes on day one, so the waiting time is useful.

## Mailboxes and daily limits

| Rule of thumb | Number | Source |
|---|---|---|
| Cold emails per domain per day | About 100 | [Video 1:14] |
| Mailboxes per domain | 3 to 5 | [Video 1:14] |
| Cold emails per mailbox per day | 20 to 25, and 20 or less when new | [Video] |
| Campaign **plus** warm-up emails per mailbox | Keep within 40 to 50 early on | [Official, Smartlead] |
| Gap between emails from one mailbox | 10 to 15 minutes | [Official, Smartlead]. The video says 5 or more |

**These are far below the technical limits.** Google allows 2,000 a day per Workspace user and Microsoft allows 10,000 recipients. [Official] Those limits are for normal business mail. Sending cold email anywhere near them will ruin the mailbox.

**To send more, add mailboxes. Do not push each one harder.**

## How many do I need?

**Ask first** (skip what the profile has)
1. How many calls a month do you want, and how many can you handle?
2. Roughly how many people could you email in total?
3. Have you sent before? About how many emails did it take to book one call?
4. What can you spend each month?

**Then work it out**

1. Emails a month = calls wanted × emails per call
2. Emails a day = emails a month ÷ 21 working days
3. Mailboxes = emails a day ÷ 25, rounded up
4. Domains = mailboxes ÷ 4, rounded up
5. **Check the market:** leads used per month = emails a month ÷ emails per lead. If the whole market is gone in under 3 months, go smaller.
6. **Check the budget:** if it costs too much, lower the goal. Never raise emails per mailbox to make up for it.

If they have no past numbers, assume **300 to 500 emails per call**, say it is an assumption, and correct it after the first 1,000 to 2,000 emails. [Ours. The video uses 200 and 500 as examples, 5:47–5:49]

**Three users, three answers** [Ours]

| | Solo agency | Oil and gas supplier | Software company with sales team |
|---|---|---|---|
| Wants | 8 calls a month | As many as the market allows | 10 calls a day |
| Market | 40,000 people | 1,200 people | 300,000 people |
| Emails per call | Unknown, assume 400 | Unknown | 200, measured |
| Maths | 3,200 a month → 152 a day | 1,200 × 3 emails over 3 months → about 57 a day | 2,000 a day |
| **Mailboxes** | **7** | **3** | **80** |
| **Domains** | **2** | **1**, plus 1 spare | **20** |
| Watch out for | Replies going unanswered | Burning a tiny market | Growing in steps, not all at once |

If the oil and gas supplier bought 50 mailboxes, they would email their whole market in about 3 days, with no chance to learn or fix anything.

> The video tells beginners to start with 25 to 50 mailboxes. **Do not use that as a default.** It only fits a large market, a proven offer and someone free to handle replies.

## DNS records

| Record | What it does, in plain words |
|---|---|
| **MX** | Says where replies should be delivered |
| **SPF** | Lists who may send for this domain |
| **DKIM** | Signs each email, to prove it was not changed |
| **DMARC** | Tells inboxes what to do if SPF and DKIM fail |
| **Tracking domain (CNAME)** | Only needed if you track opens or links. Best not to track them on cold email |

**Setup order** [Official, Google]
1. Set up SPF and DKIM.
2. Wait 48 hours.
3. Add DMARC with `p=none`. Watch the reports for about a week.
4. Move to `quarantine`, then `reject`, once real emails pass.

The video suggests going to quarantine or reject sooner. Google's gradual way is safer, because a mistake at `reject` blocks your own emails.

Fixes for DNS errors are in `10-technical-errors.md`.

## Which mailbox provider?

| Option | Good for | Be careful |
|---|---|---|
| **Google Workspace** | Default for most people | Costs more if bought direct |
| **Microsoft 365** | A second provider, to spread risk | The teacher found it lands less often, even with Microsoft users |
| **Managed SMTP** | Lower cost at larger volume | Quality varies. Test before moving everything |
| **Cheap SMTP on your own IP** | Experienced senders only | You carry the risk of the IP going bad |

- Matching the provider to the lead (Google to Google) did not help in his tests. [Video 1:02–1:05]
- He quotes 87.2% inbox for Google and 75.6% for Microsoft. He gives no source, so do not repeat these as fact.
- Small setups can stay with one provider. As you grow, spread across 2 or 3 so one problem does not stop everything.
- Check who owns the mailboxes if a sending tool or reseller sets them up. Some will not let you take them with you.

## Warm-up

Warm-up tools send friendly emails between mailboxes and reply to them. This builds a normal-looking history.

- Start on day one. Increase slowly, by 1 or 2 a day.
- Keep it running even after campaigns start.
- Avoid very cheap warm-up pools. A pool full of bad senders can hurt you.
- Follow the tool's own schedule. **Smartlead's** is: days 1–7, 5 to 10 a day. Days 8–14, 10 to 20. Days 15–21, 30 to 50. [Official]
- A 100% warm-up score does not prove you reach the inbox. Run a placement test.

## The mistake he sees most

**Replying to a lead from a different mailbox.** [Video 1:14–1:22]

The lead replies to `anna@getbrand.com`. If you answer from `anna@brand.com`, it arrives as a brand new cold email, and all the trust is lost.
Always reply from the same mailbox, inside the same thread. Do not forward mailboxes to another inbox and answer from there.
(Pointing the *domain* to your website is fine. That is a different thing.)
