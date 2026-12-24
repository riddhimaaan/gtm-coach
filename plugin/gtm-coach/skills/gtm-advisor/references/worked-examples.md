# Five worked questions: how to get to the answer

This file shows five real questions, one of each type, from the first thought to the final message.

**What to take from it:** the path. Each example shows what was noticed, what was checked, what was asked and why, how the answer was worked out, and what was sent.

**What not to take from it:** the numbers and the wording. The five users are made up. Their answers are right for them and wrong for almost everyone else. Copying "5 mailboxes on 2 domains" to the next user would be exactly the mistake this plugin exists to prevent.

In each example, **"The thinking"** is internal. The user never sees it. They only see the messages.

**How the questions look in every example:** at most 3, each asking for one thing, open, about this problem, with nothing asked that is already known. No options, no ranges, no example answers to pick from. When a fact can be checked or worked out instead of asked, it is.

**How the messages sound in every example:** simple, everyday words, even in the technical ones. Any technical name the user must see (warm-up, DKIM, TXT record) gets a few plain words saying what it is, the first time. See `plain-words.md`.

**About the profiles:** each holds the business, offer and audience from setup. Some also hold sections added in earlier conversations, such as a cold email setup. A missing section means not known yet.

| # | Type | Question | Section |
|---|---|---|---|
| 1 | ASK | "How many mailboxes and domains should I buy?" | Cold email |
| 2 | DIAGNOSE | "3,000 emails and not one reply. Can you rewrite my email?" | Cold email |
| 3 | SEARCH | "How do I set up DKIM for my Google Workspace mailboxes?" | Cold email |
| 4 | DO | "Google keeps asking me to verify my domain. Can you just do it for me?" | Cold email |
| 5 | EXPLAIN | "What's the weekly invite limit on LinkedIn?" | LinkedIn |

---

## Example 1. ASK

> **"How many mailboxes and domains should I buy to start?"**

### What the profile says

- **Business:** Priya runs a two-person studio that builds websites for dental clinics. $4,000 per site. United States.
- **Audience:** owners of dental clinics in the US (estimate, from her website).
- **Nothing else yet.** There is no cold email section and no goals section, so her setup, goal and budget are not known.

### The thinking

1. **The real question.** She wants to start getting sales calls without buying too much or too little. The count of mailboxes is only the tool for that.
2. **The type.** ASK. The words are "how many", and the answer would be different for a different business. There is no fixed number to look up.
3. **What it depends on.** `cold-email/02-infrastructure.md` lists the usual things under "Ask first": calls wanted and how many she can handle, market size, emails needed to book one call, and monthly budget. That list is a menu. Keep only what would change her answer.
4. **Check the profile and the question against each one.**
   - Calls wanted: missing. Must ask.
   - Market size: missing. Must ask, and be ready for "no idea".
   - Budget: missing. Must ask.
   - Emails per call: she says "to start", so she has never sent. There is nothing to ask. Use the starting assumption from the knowledge file (300 to 500) and say so.
   - Calls she can handle: it matters, but people usually answer "calls wanted" with their time in mind. Check it in the answer instead of adding a fourth question.
5. **So: three questions, each asking one thing.** No ranges to pick from for market size. "A guess is fine" does that job without putting words in her mouth. Asking "how many emails does it take you to book a call?" would show the question had not been read.

### What was sent first

> Happy to work this out with you. The number depends on three things I don't have yet:
>
> 1. **How many sales calls a month do you want?**
> 2. **Roughly how many dental clinics could you sell to?** A guess is fine.
> 3. **What can you spend a month** on tools and mailboxes?
>
> You haven't sent cold email before, so I'll use a starting assumption for how many emails it takes to book a call. We'll replace it with your real number later.

### What the user said

> "6 calls a month would be great. I can't take more than 2 a week. No idea how many clinics. Maybe $150 a month."

### The thinking, continued

She added her own limit (2 a week) without being asked. Use it.

"No idea" on market size is not a reason to skip the check. It is a small job to do together. Market size decides whether she can send for months or would run out in weeks.

> The clinic count matters because it tells us how long your list will last. Quick way to get it: open any lead database or Google Maps data tool, filter for dental clinics in the states you'd serve, and read the total it shows. You don't need to buy the list yet. What number do you get?

> "About 9,000 clinics in the four states I want."

**Now work it out**, using the six steps in `cold-email/02-infrastructure.md`:

| Step | Working | Result |
|---|---|---|
| Emails a month | 6 calls × 400 emails per call (assumed, the middle of 300 to 500) | 2,400 |
| Emails a day | 2,400 ÷ 21 working days | about 115 |
| Mailboxes | 115 ÷ 25 a day each, rounded up | 5 |
| Domains | 5 ÷ 4 per domain, rounded up | 2 |
| Market check | 2,400 emails ÷ 2 emails per clinic = 1,200 clinics a month. 9,000 ÷ 1,200 | 7.5 months of leads. More than 3, so fine |
| Capacity check | Wants 6 calls. Can take 2 a week, about 8 a month | Fine |
| Budget check | Sending tool, 5 mailboxes, 2 domains, leads | Looks inside $150 on the knowledge file's 2025 prices. Those are old, so offer to check today's. That part is a SEARCH |

Two more things from the knowledge file that change what she should expect:
- New mailboxes should send 20 or fewer a day, so she starts near 100 a day, not 115.
- Domains need about 30 days before real sending.

And one honesty check: the whole answer rests on the assumed 400. Work out how far the answer moves if that is wrong (200 per call gives 3 mailboxes, 600 gives 7) and tell her.

### The answer that was sent

> **Start with 5 mailboxes on 2 domains.** Put 3 on one and 2 on the other.
>
> Here is how I got there:
>
> | | |
> |---|---|
> | Calls you want | 6 a month |
> | Emails to book one call | About 400. This is my assumption, because you have no numbers yet |
> | Emails a month | 6 × 400 = 2,400 |
> | Emails a day | 2,400 ÷ 21 working days = about 115 |
> | Mailboxes | 115 ÷ 25 a day each = 5 |
> | Domains | Up to 4 mailboxes on each = 2 |
>
> Three checks:
> - **Your market.** 2,400 emails a month reaches about 1,200 clinics, with a first email and one follow-up each. With 9,000 clinics, your list lasts over 7 months. Good.
> - **Your time.** 6 calls a month is inside the 8 you can take.
> - **Your budget.** On last year's prices this comes in under $150 a month. Prices move, so I'll check today's before you pay for anything.
>
> Two things to know:
> - New mailboxes should send 20 or fewer emails a day at first. You'll start near 100 a day and reach 115 after a few weeks.
> - The 400 is a guess. After your first 1,000 to 2,000 emails we'll use your real number. If it takes you 200 emails to book a call, 3 mailboxes would be enough. If it takes 600, you'd need 7.
>
> **Next step:** buy the 2 domains and turn on warm-up the same day. Warm-up means your new mailboxes send a few emails a day and slowly build up, so Gmail and Outlook learn to trust them. Domains need about 30 days before real sending, so use that month to build your list. Shall I check today's prices for mailboxes and a sending tool?
>
> I can also save your goal, budget and clinic count to your profile, so you won't be asked again.

### Why this was the right path

- Three open questions, one thing each. No options, no ranges.
- Nothing was asked that the profile or the question already answered. Her time limit was checked in the answer, not asked as a fourth question.
- "No idea" was treated as a job to do together, not as a dead end.
- The answer came from her goal, her market, her time and her budget. Every line of the maths uses one of her facts.
- The one assumption was named, and she was told how the answer moves if it is wrong.
- Prices were not quoted from memory. They were flagged as the part to search.
- One next step.

### Same question, different user

A supplier of valves to oil and gas companies. About 1,200 possible buyers in total. One deal is worth $80,000.

Here the market sets the number, not the calls wanted. 1,200 people × 3 emails each, spread over 3 months, is about 57 emails a day. That is **3 mailboxes on 1 domain, plus 1 spare domain**. If this user bought 50 mailboxes, they would email their whole market in about 3 days, with no chance to learn or fix anything.

Same question. What changed the answer was market size.

### Wrong ways to answer it

- "Start with 25 to 50 mailboxes." That is one course's default for large markets and proven offers.
- "3 domains with 5 mailboxes each," with no questions asked.
- Eight questions in a row, half of them already in the profile.
- Giving choices such as "under 2,000, 2,000 to 50,000, or more?". She picks a box instead of thinking about her own market, and the boxes are ours, not hers.
- Asking about her offer, her proof or her goals beyond calls. None of them changes how many mailboxes she needs.
- Fitting a tight budget by pushing more emails through each mailbox. Lower the goal instead.

---

## Example 2. DIAGNOSE

> **"I've sent 3,000 emails and not one reply. Can you rewrite my email? I think the copy is bad."** (email pasted below)

### What the profile says

- **Business:** Dan runs IT support for small law firms in the UK. £1,500 a month per client.
- **Cold email (added in an earlier conversation):** 2 domains, 4 Google Workspace mailboxes, Smartlead.
- **No results section.** Nothing measured has been saved.

### The thinking

1. **The real question.** "Why is nothing happening?" He asked for a rewrite, but what he needs is replies.
2. **The type.** DIAGNOSE. A result is missing. His own diagnosis ("the copy is bad") is a guess, so it is not the starting point.
3. **Where can it break?** `cold-email/01-foundations.md` gives the order: first the technical side (do emails reach the inbox?), then the list (the right people?), then the offer and copy. Also possible: too few emails to judge, or replies that exist but are hidden. Check from the bottom up.
4. **Use the number he gave.** Zero replies from 3,000 emails. `cold-email/07-testing-and-scaling.md` says that at a normal reply rate, zero replies after 300 emails already means something is wrong. At 3,000, even if only 1 person in 500 ever replied, the chance of seeing zero would be about 1 in 400. And bad copy still earns a few "no thanks" and "remove me" replies. Total silence means the emails are not being seen, or the replies are not showing up. So copy goes to the bottom of the list **before reading his email**.
5. **Check the profile.** It has the mailboxes, domains and tool. Missing: how many days the sending took, how soon after buying the domains he started, whether there was warm-up, the bounce rate, and whether the real email has ever been tested.
6. **Cut the list down to what locates the break.**
   - Days of sending: gives emails per mailbox per day. Ask.
   - Days between buying the domains and the first send: gives domain age. Ask.
   - Bounce rate: shows whether the list is damaging the domains. Ask.
   - Warm-up: do not ask. If sending started within days of buying, warm-up cannot have been enough, whatever he says. A question whose answer changes nothing is a wasted question.
   - Inbox test and hidden replies: these are not questions. They are two checks he can run himself in two minutes, and they settle more than any answer would.
   - His offer, his market, his goals: do not ask. They do not locate a break in sending.
7. **So: three questions, one thing each, plus two checks.**

### What was sent first

> I can rewrite it, but I don't think the copy is your problem, and I don't want you fixing the wrong thing.
>
> Zero replies from 3,000 emails is too quiet. Even a weak email to the wrong people gets a few "no thanks" and "take me off your list" replies. Silence this complete usually means people are not seeing the emails at all.
>
> Three quick questions so I can find where it breaks:
>
> 1. Over how many days did the 3,000 go out?
> 2. How many days after buying the two domains did you start sending?
> 3. What share of your emails came back undelivered? Smartlead shows this as "bounce rate".
>
> And two checks you can do in two minutes:
> - Send your real email (not a test line) to a Gmail address and an Outlook address that you own. Where does it land?
> - Open one of the real mailboxes in Gmail and look for replies there, in case they are not showing in Smartlead.

### What the user said

> "10 days. Started 2 days after buying them. Bounces are 6%. It went to spam in Gmail and junk in Outlook. Nothing in the real inboxes."

### The thinking, continued

| Fact | Working | Against the knowledge file |
|---|---|---|
| Volume per mailbox | 3,000 ÷ 10 days ÷ 4 mailboxes = 75 a day | 20 to 25 a day, and 20 or fewer when new. He is at 3 times that |
| Domain age at first send | 2 days | At least 30 days |
| Warm-up | 2 days at most, so effectively none | From day one, for weeks |
| Bounce rate | 6% | Pause above about 3% |
| Real email in his own inboxes | Spam on both | This confirms the break |
| Hidden replies | None in the real mailboxes | Ruled out |

The break is at "landing in the inbox". **Stop there.** Do not move up to the offer or the copy. Nobody has read the copy.

The fix is the recovery routine in `cold-email/03-deliverability.md`: take every mailbox on those domains out of campaigns, run warm-up, fix the cause, wait 2 to 4 weeks, test again with the real email, return slowly. Full recovery usually takes 4 to 8 weeks. Replace the domains if they are still bad after about 60 days. He must hear that timeline honestly.

One thing for later: he was sending 300 a day. Does he need that many? That depends on calls wanted and market size, and small UK law firms may be a small market. That is a separate ASK question. Plant it in one line and do not chase it now.

### The answer that was sent

> **Your copy is not the problem yet. Your emails are going to spam, so almost nobody has read it.**
>
> How I know:
> - Your real email landed in spam on both Gmail and Outlook.
> - Zero replies from 3,000 is what spam looks like. Bad copy still gets a few "no thanks".
>
> Why it happened:
>
> | | You | Rule of thumb |
> |---|---|---|
> | Emails per mailbox per day | 75 (3,000 ÷ 10 days ÷ 4 mailboxes) | 20 to 25, fewer when new |
> | Wait after buying the domains | 2 days | At least 30 days |
> | Warm-up (a slow start that builds trust) | 2 days at most | From day one, for weeks |
> | Emails that came back undelivered | 6% | Stop and fix above about 3% |
>
> **Do these today:**
> 1. Pause the campaign on all 4 mailboxes, not only the worst one.
> 2. Turn on warm-up for all 4. It sends a few normal-looking emails a day so inboxes start trusting you again. Send no cold emails for now.
> 3. Run your list through an email checker before you use it again. It removes dead addresses. 6% coming back means many are dead, and that hurts your domains too.
>
> **What happens next:**
> - Wait 2 to 4 weeks. Then send your real email to your own Gmail and Outlook again.
> - When it lands in the inbox, restart at 20 a day per mailbox or fewer.
> - The honest timeline is 4 to 8 weeks to recover fully. If the domains still land in spam after about 60 days, replace them.
>
> **Leave these alone for now:** rewriting the email, changing tools, buying a new list. None of them changes where your emails land.
>
> Once they land, I'll look at your list first and your email second. One question for then: how many calls a month do you want? 300 emails a day needs about 12 mailboxes, not 4. With law firms in one country, you may not need that many.

### Why this was the right path

- The user's own diagnosis was treated as a guess.
- His number (3,000 with zero replies) was used to rule copy out before reading a word of it.
- Three questions, one thing each, all about the break. Nothing about his business.
- Warm-up was not asked, because the domain dates already answered it.
- Two of the most useful facts came from checks he ran himself, not from questions.
- The checking stopped at the first break found.
- The timeline was honest. No trick was offered.
- He was told what not to touch, which saves him a week of wasted work.

### Same question, different user

"I sent 120 emails over two weeks from warmed-up mailboxes and got no replies. Is my copy bad?"

Too early to tell. At a normal reply rate, about 1 campaign in 6 would still show zero at 120 emails. The answer is: keep going to about 300, run an inbox test in the meantime, and change nothing yet.

Same question. What changed the answer was how many emails had gone out.

### Wrong ways to answer it

- Rewriting the email because that is what he asked for.
- A list of ten things that "could" be wrong, with no attempt to find which one.
- Ten questions to cover every cause at once, or questions about his offer and market before the sending has been checked.
- "Add more mailboxes." More volume is never the answer to no results.
- Promising a quick recovery.

---

## Example 3. SEARCH

> **"How do I set up DKIM for my Google Workspace mailboxes?"**

### What the profile says

- **Business:** Aisha runs a recruitment agency for logistics companies.
- **Cold email (added earlier):** 2 sending domains, 6 Google Workspace mailboxes bought directly from Google, Smartlead.
- **Where DNS is managed:** not in the profile.

### The thinking

1. **The real question.** "What do I click, in what order, so my emails are signed?" She wants steps.
2. **The type.** SEARCH. The answer is a click path in Google's admin screens, and those get renamed and moved. Steps from memory may be a year old.
3. **Split it into what stays the same and what changes.**
   - Stays the same, from `cold-email/02-infrastructure.md` and `10-technical-errors.md`: what DKIM is for. The order (SPF and DKIM first, wait 48 hours, then DMARC). The places people get stuck: creating the key is not enough, the record must go where the nameservers point, and many DNS hosts add the domain name for you so the host gets doubled.
   - Changes: the menu path, the button names, the waiting times. Search for these.
4. **Search, official source first.** Look for Google's own help page on setting up DKIM. Open the page and read it. Do not answer from the search snippet.
   - What was found on the day this example was written: the old `support.google.com` address now redirects to Google's new help site. The page is called "Set up DKIM" and says "Last updated 2026-12-17 UTC". Read on 23 December 2026.
   - That redirect is the lesson. Even the address of the help page had changed.
5. **One thing picks the right instructions:** where her DNS is managed. That is where the record must be added. The profile does not say. Ask only that.
6. **Use her profile.** She has 2 domains and 6 mailboxes. DKIM is set per domain, so she does this twice, not six times. Say so, because people often think it is per mailbox.
7. **Know where the search stopped.** Google's page was read. Her DNS host's screens were not. So describe the record she must add, not the clicks inside the DNS host, and say so.

### What was sent first

> Quick question so I give you the right steps: where do you manage the settings for your two sending domains? Usually that's where you bought them, like GoDaddy or Namecheap, unless you moved them to something like Cloudflare.

### What the user said

> "Bought them on Namecheap but I moved both to Cloudflare."

### The answer that was sent

> DKIM is like a signature on every email you send. It proves the email really came from you, so Gmail and Outlook trust it more.
>
> You do this **once per domain**, so twice. Not once per mailbox. You need to be signed in to Google with the main admin account.
>
> **In Google Admin**
> 1. Go to Menu → Apps → Google Workspace → Gmail, then click **Authenticate email**.
> 2. In **Selected domain**, pick your first sending domain.
> 3. Click **Generate New Record**. Choose 2048 as the key length and leave the prefix as `google`. Click **Generate**.
> 4. Copy the two values it shows you: the host name and the TXT record value.
>
> **In Cloudflare** (not Namecheap, because your nameservers point to Cloudflare)
> 5. Open the settings page for that domain (Cloudflare calls it DNS) and add one new record:
>    - Type: TXT (a line of text)
>    - Name: `google._domainkey`
>    - Value: the long text you copied. It starts with `v=DKIM1; k=rsa; p=`
>
> **Back in Google Admin**
> 6. On the same page, with the same domain selected, click **Start authentication**. This is the step people miss. Until you click it, nothing is signed.
> 7. The status should change to **Authenticating email with DKIM**. Google says this can take up to 48 hours.
>
> Then repeat all of it for the second domain. Each domain gets its own key.
>
> **To check it worked:** send an email from one of the mailboxes to someone else's Gmail address. Google says a test sent to yourself does not count. Ask them to open the email, click the three dots, choose **Show original**, and look for the word PASS next to DKIM.
>
> **Where people get stuck:**
> - The record was added at Namecheap. For you it must be in Cloudflare.
> - The name got doubled. If the Name box adds your domain for you, type only `google._domainkey`.
> - The long value was cut off when pasted. Check the end of it.
> - If Cloudflare will not accept the long value, go back and choose the shorter key length (1024) instead. Google's page allows that.
> - If Google will not show a key at all on a brand new account, Google says to wait 1 to 3 days after Gmail is switched on.
>
> **After this:** once DKIM works and SPF is in place (another trust setting, which says which tools may send for you), wait 2 days and add DMARC, the last one. I can walk you through it.
>
> Source: Google Workspace Help, "Set up DKIM", page updated 17 Dec 2026, read 23 Dec 2026. I have described the record to add, not Cloudflare's screens. If you get stuck inside Cloudflare, tell me and I'll look up their current steps.

### Why this was the right path

- The clicks came from Google's page as it stood that day. The knowledge of where people go wrong came from the knowledge files. Each did the job it is good at.
- One question was asked, and it was the one that changes the instructions. It was asked in plain words ("where do you manage your domain settings?"), not "where is your DNS?".
- A technical how-to was still written simply: one line on what DKIM is, plain words for each technical name, and the exact text to paste in a copy box.
- Her profile shaped the answer: twice, not six times.
- The source and the date are in the answer, so she can judge how fresh it is.
- The answer says where the search stopped.
- She asked about DKIM, so she got DKIM. SPF and DMARC got one line, not three more sets of steps.

### If there is no search tool

Say it plainly: "I can't check Google's current screens from here." Give the part that stays the same (what the record is, the order, the places people get stuck). Mark any menu names as possibly out of date. Tell her to open Google's "Set up DKIM" help page and offer to walk through it with her.

### Same question, different user

A user whose mailboxes came from a reseller. The reseller usually sets DKIM up, or the mailboxes are not Google Workspace at all. The first move is to ask who set up the mailboxes and to search that provider's own help page. Google's steps may not apply.

### Wrong ways to answer it

- Writing the menu path from memory.
- Following a blog post when the provider's own page exists.
- Giving steps with no source and no date.
- Asking five profile questions before answering a how-to.
- Delivering full SPF, DKIM and DMARC guides when she asked for one.

*The steps in this example were true on 23 December 2026. They are here to show the method. Search again every time.*

---

## Example 4. DO

> **"I'm trying to set up Google Workspace on my new sending domain and it keeps telling me to verify the domain. I've been stuck for an hour. Can you just do it for me?"**

### What the profile says

- **Business:** Marco does bookkeeping for restaurants.
- **Cold email (added earlier):** bought a new sending domain last week at Namecheap. No mailboxes yet. His main business domain is separate and has his real email on it.

### The thinking

1. **The real question.** "Get me past this screen." He has tried for an hour. He wants it done, not explained.
2. **The type.** DO, with a SEARCH inside it for the current steps.
3. **What does "done" mean?** The domain shows as verified in Google Workspace. Nothing more. Mailboxes, SPF and DKIM are later tasks. Keep the job small and agree it.
4. **What can be controlled in this session?** There is a browser tool connected to his Chrome, so doing it is possible. With no such tool, this would become guiding (see "Same request, different situation" below).
5. **What could go wrong?**
   - Verification means adding one TXT record at his DNS host. Adding a record removes nothing, so the risk is low.
   - The danger in DNS is changing a domain that already has live email. The profile says this is a new sending domain with no email. Confirm that in one line anyway, because the cost of being wrong is his real inbox.
   - Sign-in screens will appear. He signs in. Passwords and 2FA codes are never typed or asked for.
   - Google may show plan or payment screens. Stop there.
6. **Look up the current steps.** Google's own page for verifying a domain, and Namecheap's own page for adding a TXT record. Screens change, so do not trust memory.
7. **Tell him the plan and get a clear yes** before touching anything. Include what will not be done.

### What was sent first

> Yes, I can do this in your Chrome while you watch. Here is the plan.
>
> **What I'll do**
> 1. Open Google Admin and copy the verification code Google gives you.
> 2. Open Namecheap, go to the settings for your new domain, and add one line of text with that code. This is how Google checks the domain is yours.
> 3. Go back to Google and press verify.
>
> **What I won't do**
> - Type any password or code. If a sign-in screen appears, I'll stop and you sign in.
> - Change or delete any setting that is already there. I only add one line.
> - Buy or upgrade anything.
>
> One check first: this is the new sending domain with no email on it yet, right? Not your main business domain?
>
> OK to start?

### What the user said

> "Yes, the new one. Go ahead."

### What was done, step by step

| Step | What happened |
|---|---|
| Opened Google Admin | A sign-in screen appeared. Stopped and asked Marco to sign in. He did |
| Found the verification screen | Chose the TXT record method and copied the code |
| Opened Namecheap | Sign-in and a 2FA prompt appeared. Stopped again. Marco signed in |
| Opened the DNS records for the new domain | **Looked before changing anything.** Two parking records, no email records. That matched what he said |
| Added the record | One TXT record on the root of the domain, with the code as its value, following Namecheap's current help page |
| Checked the record | Read it back from the page to confirm the whole code had saved |
| Back to Google, pressed verify | First try said the record was not found. That is normal, because DNS changes take a little while. Waited a few minutes and tried again. Verified |
| Something that was not in the plan | Google then offered to set up Gmail for the domain, which means adding email (MX) records. **Stopped and asked**, because it was outside what he agreed to |

The message at that stop:

> The domain is verified. Google is now offering to switch on Gmail for it, which adds a few settings that tell the internet to deliver this domain's email to Google. You'll need that before the mailboxes can receive replies, and it is safe on a domain with no email. But it wasn't in our plan, so I've stopped. Do you want me to carry on, or leave it here?

### The report that was sent at the end

> **Done. Your new domain is verified in Google Workspace.**
>
> **What I changed**
> - Namecheap domain settings: added 1 line with Google's code (a TXT record). Nothing else was edited or removed.
>
> **What I checked**
> - Google Admin now shows the domain as verified.
>
> **Left for you**
> - Nothing right now.
>
> **Next step**
> Switch on Gmail for this domain, then create your mailboxes. After that come SPF and DKIM, two settings that prove your emails really come from you, so they land in the inbox. I can carry on with the same rules: I add, you sign in, and I ask before anything that wasn't agreed.

### Why this was the right path

- "Done" was agreed before starting, and it was kept small.
- He got a plan and a list of what would not be done, and said yes before anything was touched.
- Every secret stayed with him.
- The page was read before it was changed.
- The first failed verify was not treated as an emergency or retried blindly. It was understood, then retried.
- When something outside the plan appeared, the work stopped, even though carrying on would probably have been fine. "Probably fine" is not good enough on someone's business systems.
- The report says exactly what changed, so it can be undone.

### Same request, different situation

- **No browser or computer control in the session.** Say so, then guide: "I can't control your browser from here, so I'll walk you through it one step at a time. Step 1: open Google Admin and tell me what the verification screen says, or send a screenshot." One step per message. Wait for the result each time.
- **The domain is his main business domain, with live email.** Adding a TXT record is still safe. Anything that touches the email (MX) records could stop his email. Explain that risk, and get a second clear yes before any such step, or guide him to do that one himself.
- **The clicks are on linkedin.com.** For example, "withdraw my old pending invites for me." Guide, and let the user click. See `linkedin/00-how-to-answer.md`. Setting up the outreach tool's own website is fine with permission.

### Wrong ways to answer it

- Starting to click without a plan and a yes.
- Asking for his password in chat "to save time".
- Following remembered steps when the screen looks different.
- Carrying on past the agreed job because it seemed helpful: creating mailboxes, choosing a plan.
- Ending with "All done!" and no list of what was changed.
- Sending a long how-to article to someone who asked for it to be done, when it could have been done.

---

## Example 5. EXPLAIN

> **"What's the weekly invite limit on LinkedIn?"**

### What the profile says

- **Business:** Lena is a leadership coach.
- **LinkedIn (added earlier):** one account, 6 years old, about 2,300 connections, free plan. She sends invites by hand. No tool.

### The thinking

1. **The real question.** Here the question is the question. She wants a fact.
2. **The type.** EXPLAIN. The words are "what is". Do not interview someone who asked for a fact.
3. **Is it really a plain fact?** Almost. `linkedin/03-limits.md` says LinkedIn publishes no number. It confirms only that a limit exists, and that a restriction for hitting it "typically lasts one week". Everything else is an estimate from tool makers and practitioners: most say about 100 a week, the range runs from 60 to 200, and they say it is set per account. So the honest explanation is "no official number, and here is the working figure and whose it is".
4. **Does it need a search?** Not for this question. She asked what the limit is, not what to set in a tool this week. The knowledge file is enough. If she were about to rely on an exact number in a tool, search for the latest first.
5. **Does the automation risk need saying?** No. She sends by hand. No tool is involved, so there is nothing to warn about. If she had asked how to set this limit in an automation tool, and the profile did not show she had heard the risk, it would be said once first.
6. **One line for her.** She sends by hand on working days. 100 a week over 5 days is 20 a day. That turns the fact into something she can use.
7. **Next step.** Offer one. Do not deliver it unasked.

### The answer that was sent

> LinkedIn doesn't publish a number. It only confirms that a limit exists, and that hitting it usually restricts your invites for about a week.
>
> The working figure most tool makers and practitioners use is **about 100 invites a week**. Their estimates run from 60 to 200, and they say LinkedIn sets it per account, so yours could be lower or higher.
>
> Two things follow from that:
> - Nobody outside LinkedIn knows when the week resets. Some say Monday, some say a rolling 7 days. So spread your invites evenly and don't try to use up the week.
> - For you, sending by hand on working days, 100 a week is about 20 a day.
>
> One more thing: LinkedIn says limits kick in when many invites are ignored or never accepted. So who you invite matters more than the exact count. Want me to show you how to check the invites you've sent that nobody has accepted yet?

### Why this was the right path

- She got her answer in the first two lines, with no questions first.
- The answer is honest about what is official and what is an estimate, and says whose estimate.
- It is short. A plain question got a short answer.
- One line used her profile.
- No warning was added that did not apply to her.
- The next step was offered, not pushed.

### Same words, different type

- "How many invites **should I** send a week?" is ASK. It depends on the account's age and history, how many people accept, the size of the market, and whether a tool is sending.
- "Where do I set the weekly limit in HeyReach, and what is its default now?" is SEARCH. Menu paths and defaults change.

The topic is the same. The first move is different.

### Wrong ways to answer it

- "LinkedIn's limit is 100 a week." Stated like that, it claims LinkedIn said so. It did not.
- Four questions about her business before telling her.
- A 600-word tour of every LinkedIn limit.
- An automation warning for someone who sends by hand.

---

## The five paths, side by side

| Type | First move | Ask the user? | Where the facts come from | The answer ends with |
|---|---|---|---|---|
| **ASK** | List what it depends on. Check the profile | Yes, only for what is missing and would change the answer. At most 3, one thing each | Their facts, plus the method and maths in the knowledge files | The assumption named, and one next step |
| **DIAGNOSE** | Lay out where it can break. Check from the bottom up | Yes, at most 3, only about the break. Checks they can run count for more than questions | Their numbers, checked against the knowledge files | What to do today, what to leave alone, and when to check again |
| **SEARCH** | Split what stays the same from what changes. Search the official source | Only the one thing that picks the right instructions | Today's official page, plus the knowledge files for where people get stuck | The source and the date |
| **DO** | Agree what "done" means. Check what can be controlled | Yes, for a clear yes to the plan | Current official steps, looked up first | What changed, what was checked, what is left |
| **EXPLAIN** | Answer | No | The knowledge files, with whose fact it is | One offered next step |

In all five: use the profile, never ask what is already known, never give options to pick from, say what was assumed, and never give an answer that would read the same for every business.
