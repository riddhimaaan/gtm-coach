---
name: gtm-setup
description: >
  This skill should be used the first time someone uses the GTM coach
  plugin, or when the user says "set me up", "start setup", "run the
  setup", "set up my profile", "update my profile", "my business has
  changed", "change my offer", "change my target audience", or when an
  outbound question comes up and no saved profile (gtm-profile.md) can be
  found. It asks the user for three things, their business, their offer
  and their target audience, through a website, a document or a few typed
  lines. Claude works out the rest itself and saves a short profile so
  later answers fit them.
metadata:
  version: "0.2.0"
---

# GTM setup

## Why this exists

Every answer this plugin gives depends on who is asking. The setup learns three things once: **the business, the offer and the target audience.** Claude works out everything else from what the user gives.

Keep it simple. The setup is one request from Claude, one reply from the user, and a saved profile. Anything else an answer needs (mailboxes, tools, budget, results) is asked later by the `gtm-advisor` skill, only when a question needs it.

## How to talk during setup

- Speak to the user directly: "you", "your business", "your offer". Never "the business", "the sample business" or "this user".
- Simple, everyday words. Short sentences. No jargon or short forms (ICP, TAM, GTM) in what the user reads, in the request or in the summary. Say "who you sell to", not "your ICP".
- Do not interview. The setup asks for three things, once.
- **No multiple choice.** No option lists, no ranges, no example answers, and no tool that shows clickable choices.
- Never ask for passwords, API keys, 2FA codes or card details.

## Step 1: Look for an existing profile

Check the working folder for `gtm-profile.md`.

- **Found:** show a 3-line summary and ask what has changed. Update only that.
- **Not found:** go to step 2.

## Step 2: Ask for the three things

Send one short message. Say it is a one-time setup, then ask for:

1. **Your business:** what you do.
2. **Your offer:** what you sell and what the customer gets.
3. **Your target audience:** who you sell to.

Say they can give it any way they like:

- **a website link** (easiest),
- **a document** (an offer doc, pitch deck, sales page or notes: attach it, paste it or give its file path),
- **or a few lines typed straight in.**

That is the only question in the setup. Do not add more.

## Step 3: Read it and work out the rest

Read what they gave.

- **Website:** read the home page, then up to 4 more pages that show the offer: services or product, pricing, case studies or customers, about. If the site cannot be opened here, say so in one line and ask them to paste the text or type a few lines instead.
- **Document or text:** read all of it.

Then work out the profile yourself. Do not ask follow-up questions.

| Work out | How |
|---|---|
| What you sell, and who buys it | What they said, or the home page and product pages |
| The offer, and the result it promises | Headline, sales page, pricing page |
| Price | Pricing page, if shown. If not shown, leave it out |
| Proof | Case studies, numbers, testimonials, logos, if shown |
| Where you sell | Contact page, currency, language, case study locations |
| Who to target | Their own words if they gave them. Otherwise your read from the customers, case studies and offer: industry, rough company size, location |
| Who to contact | The buyer's likely job title, from the offer and the customers |

Be specific. "B2B SaaS companies with 20 to 200 staff in the US, contact the Head of Sales" is useful. "Businesses that need growth" is not.

**When the material is thin** (one line, or no clear buyer), still make your best guess from what they sell, and mark it as your estimate. Do not ask questions to fill the gaps. A missing price or proof is fine. If a later question needs it, the advisor asks then.

## Step 4: Save the profile

1. Use the format in `references/profile-template.md`. Fill in only its core part: Business, Offer, Audience, and Notes if needed. Leave out any line you have nothing for.
2. Mark where each fact came from, using the template's marks. Your own read goes in as `(estimate)`. An estimate that looks like a fact will mislead later answers.
3. Put today's date at the top.
4. Save it as `gtm-profile.md` in the working folder.
5. If files cannot be saved in this session, give the profile in one block. Ask them to keep it and paste it at the start of later conversations. Say plainly that it could not be saved.

## Step 5: Show it and finish

Show what you saved in 5 to 8 short lines, speaking to them: "You sell ...", "Your buyers are ...". Point out which lines are your own estimate.

Then, in one or two lines: it is saved, they can correct anything by just telling you, and they can now ask any question about cold email or LinkedIn outreach.

Do not wait for approval before saving. Do not give advice or a to-do list unless they ask. If they correct something, update the file.

## If they later want help choosing who to target

If the user says they don't know who to sell to, or asks for help choosing a market, use `references/finding-your-market.md`. Never run it as part of the setup itself.

## Never do this

- Never ask more than the one setup request.
- Never use multiple choice, option lists, ranges or clickable question tools.
- Never ask about anything the user already gave.
- Never ask about tools, domains, mailboxes, LinkedIn accounts, budget, goals, team or results during setup.
- Never make the user finish the setup before answering a question. If they ask something in the middle, answer it and come back.
- Never save a guess as a fact.
- Never put secrets in the profile.
