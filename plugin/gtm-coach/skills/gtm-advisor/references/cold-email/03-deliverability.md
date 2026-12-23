# Deliverability: staying out of spam

## The idea behind it

Providers watch how people react to you. Replies build trust. Spam reports, bounces and silence destroy it.
**The strongest protection is sending something relevant to the right person.** Settings only support that.

## What hurts most

1. **Spam complaints.** The biggest killer. Google says stay **below 0.1%** and never reach **0.3%**. [Official] That means 1 complaint in 1,000 emails is the line. 3 in 1,000 is trouble.
2. **Bounces.** Smartlead lists a steady bounce rate **above 3 to 5%** as a reason mailboxes get cut off. [Official]
3. **Sudden jumps in volume.**
4. **Blacklists**, often from bad data that contains spam traps.
5. **Copy that looks like spam:** links, images, hype words, the same text sent thousands of times.

## Am I in spam?

Do not judge from opens. Open tracking is unreliable and can hurt delivery. Use these instead:

- **Reply rate falls sharply.** *Example:* 2.7% down to 0.5% with nothing else changed. [Video 5:44–5:46]
- **Inbox placement test.** Send your **real email** to a set of test inboxes. Testing with "hello, this is a test" tells you nothing.
- **Your own accounts.** Send to your own Gmail and Outlook. Look for warning banners too.
- **Google Postmaster Tools** for domains that send enough mail to personal Gmail accounts.

**Read test results by who your leads are.** 0% on Zoho hardly matters. 0% on Google is an emergency if most of your leads use Google. [Video 2:20–2:28]

## Finding the cause

**Ask first**
- When did it start, and what changed just before? (new list, new copy, more volume, new tool)
- Is it every mailbox, one domain, or one provider?
- How old are the domains, and how many emails a day per mailbox?
- What is your bounce rate?

**Then check in this order, and stop when you find it** [Video 1:54–2:28]

1. **DNS:** do SPF, DKIM and DMARC pass?
2. **Blacklist:** is the domain on a major list? (IP listings matter little on Google or Microsoft, a lot on your own SMTP)
3. **Placement test** with the real email
4. **Copy:** test a plain two-line email from the same mailbox. If that lands and the real one does not, the copy is the problem
5. **Reputation:** new domain, too much volume, bad list

**Clues that narrow it down** [Ours]

| What you see | Most likely |
|---|---|
| Only one domain is affected | That domain's reputation or DNS |
| All domains, same day | Copy, list, or a tool problem |
| Only Outlook leads | A Microsoft problem. Check DNS alignment first |
| Bounces jumped as well | The list |
| Promotions tab, not spam | The copy looks like marketing |

## Recovering a damaged domain [Video 2:16–2:40]

1. Take **every mailbox on that domain** out of campaigns. Not just the worst one.
2. Leave warm-up running. Send nothing cold.
3. Fix the cause. Otherwise it will happen again.
4. Wait 2 to 4 weeks. 4 is safer.
5. Test again with the real email.
6. Return slowly, as if it were new.
7. If it is still bad after about 60 days, replace the domain.

Full recovery usually takes 4 to 8 weeks. This is why it helps to have a spare warmed domain.

**When to pull a mailbox out:** the video gives different numbers in different places (50%, 70%, 80%). Our starting rule: **below 80%, investigate. Below 50%, pull it out.** [Ours]

## Bounces

| Cause | Fix |
|---|---|
| Address does not exist | Verify the list. Remove it for good |
| List is old | Re-verify anything older than about 3 months |
| "Catch-all" address (cannot be checked) | Leave out, or run through a catch-all checker |
| Blocked for content or reputation | This is not a list problem. Go to the order of checks above |

**Read the bounce message before acting.** "User unknown" and "message rejected" need opposite fixes.

## Settings that keep you safe

- Slow ramp on
- Stop when a lead replies: on
- Open and link tracking: off
- First email: plain text, no links, no images
- Pause automatically when bounces climb
- Send only to addresses marked good
- One sending tool per mailbox. Two tools double the volume without you noticing
