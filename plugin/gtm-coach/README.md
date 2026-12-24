# GTM Coach

Outbound advice that fits your business.

Most advice on cold email and LinkedIn outreach is one-size-fits-all: "buy 25 mailboxes", "send 30 invites a day". The right answer depends on what you sell, how big your market is, what you can spend and what you have already set up.

This plugin makes Claude find those things out first, and then answer for you.

## Install

In Claude Code, run these two commands:

```
/plugin marketplace add riddhimaaan/gtm-coach
/plugin install gtm-coach@gtm-coach
```

Or in one step:

```
/plugin install gtm-coach --marketplace riddhimaaan/gtm-coach
```

Then say "set me up".

## What it does

- **Learns your business once.** Give it your website, a document or a few lines of text. Claude works out what you sell, your offer and who to target, and saves it. Anything else, like your mailboxes or tools, it asks about only when a question needs it.
- **Answers by working out what the answer depends on.** Ask "how many mailboxes do I need?" and Claude checks what it knows about you, asks only for what is missing, and shows its maths.
- **Finds what is broken before suggesting a fix.** "No replies" could be five different problems. Claude finds which one.
- **Looks up what changes.** For prices, limits and click-by-click steps, Claude searches the official source and tells you the date.
- **Can do setup tasks with you.** If your Claude can control your browser, it can carry out a setup task with your permission. It tells you the plan first, never handles your passwords, and stops before anything that costs money.

## What is inside

| Skill | What it is for |
|---|---|
| `gtm-setup` | The first-time setup. Also used to update your profile |
| `gtm-advisor` | Answers cold email and LinkedIn outreach questions using your profile |

Knowledge included in this version:

- **Cold email:** whether it fits your business, domains and mailboxes, DNS, deliverability, lists, offer, copy, testing and scaling, replies, tools, common errors, rules and law.
- **LinkedIn outreach, technical setup:** rules and risk, accounts, limits, warm-up, choosing a tool, connecting accounts, HeyReach setup, staying safe, restrictions.

Not included yet: offer crafting in depth, creative outbound, and LinkedIn targeting, messaging and reply handling.

## How to use it

1. **Run the setup.** Say "set me up". Claude asks for three things: your business, your offer and your target audience. Give it your website, a document, or a few lines typed in. Claude works out the rest and saves it. No other questions.
2. **Ask your question.** For example:
   - "How many mailboxes and domains should I buy?"
   - "I've sent 2,000 emails and got no replies. What's wrong?"
   - "How do I set up DKIM for Google Workspace?"
   - "How many LinkedIn invites can I send a day?"
   - "Which LinkedIn tool should I use?"
3. **Keep your profile fresh.** Say "update my profile" when something changes.

## Where your profile is kept

Your answers are saved as a file called `gtm-profile.md` in the folder you are working in with Claude. It stays on your computer. You can open it, edit it or delete it at any time.

Use the same folder each time, so Claude can find it. If Claude cannot save files in your setup, it will give you the profile as text to keep and paste in next time.

The profile never holds passwords, keys or card details.

## Things to know

- **LinkedIn automation tools break LinkedIn's rules.** All of them do. Claude will tell you this once, plainly, and then help you lower the risk if you choose to go ahead.
- **Claude will not help with** fake or rented LinkedIn accounts, getting past identity checks or platform limits, or sending without an opt-out.
- **Numbers are rules of thumb.** Most figures in outbound come from practitioners and tool makers, not from Google or LinkedIn. Claude says whose number it is. Your own results always beat them.
- **Web search and browser control depend on your Claude setup.** Without web search, Claude will tell you when a step may be out of date. Without browser control, it guides you step by step.

## Setup needed

None. There are no accounts to connect and no keys to enter.
