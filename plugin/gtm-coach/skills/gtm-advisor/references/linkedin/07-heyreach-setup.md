# Setting up HeyReach

HeyReach is the tool most of the sources use, so this file walks through it. Other tools follow the same order.

- Read on 23 Dec 2026 from HeyReach's help centre and tutorial videos.
- **Screens and menu names change.** Before guiding a user click by click, open the current help article at help.heyreach.io and follow that.
- HeyReach is a vendor. Its safety claims are its own. See `01-rules-and-risk.md`.

## Words HeyReach uses

| Word | Meaning |
|---|---|
| Sender | A LinkedIn account connected to HeyReach |
| Seat | A paid slot for one sender |
| Workspace | A separate area with its own senders, lists, campaigns and inbox |
| Unibox | One inbox showing replies from all senders |
| Cooldown Mode (❄️) | LinkedIn's weekly invite limit was hit. Invites stop until Monday |
| Lock | A hidden pause of a few hours after "slight pushback from LinkedIn" |

## The order to set things up

1. Account ready? → `02-accounts.md`
2. Sign up, create the workspace
3. Connect the LinkedIn account → `06-connecting-accounts.md`
4. **Set limits before anything else**
5. Build a lead list
6. Build the campaign: exclusions, sequence, senders, schedule
7. Launch small
8. Check the inbox daily and the health numbers weekly → `08-staying-safe.md`

Do not launch on the same day as connecting, at default limits, with a 2,500-person list.

## 1. Plan and workspace

**Plans** [HeyReach, 23 Dec 2026. Check the live page]

| Plan | Price a month | Senders |
|---|---|---|
| Growth | $79 per sender. $59 each with 10 or more. Cheaper if paid quarterly or yearly | Pay per sender |
| Agency | $999 for 25. $1,399 for 50 | Fixed pool shared across client workspaces |
| Unlimited | $2,999 | 300 shared seats, more on request |

- A 14-day free trial exists.
- Only connected sending accounts are billed. Teammates who just manage are free. [Video DHnf246o1aw 18:04]
- Removing a seat takes effect at the next billing cycle, not at once.

**Workspaces**
- One person or one team: one workspace.
- Agency: one workspace per client, so clients cannot see each other. [Video DHnf246o1aw 4:01]
- Members can be limited to parts of a workspace. Someone who only answers replies can get Unibox only. [Video DHnf246o1aw 18:04]

## 2. Limits (do this first)

LinkedIn accounts → **Configure limits** on the sender.

| Setting | HeyReach default | A careful start |
|---|---|---|
| Connection requests a day | 25 | 5 to 10, rising to 15 to 20. See `04-warm-up.md` |
| Messages a day | 40 | 20 |
| Profile views, likes, follows | Varies | Low. About 20 to 25 [Video 5eJpsKv2Hco 3:00] |

Things people get wrong:
- **The limit is per sender, not per campaign.** A sender in three campaigns shares one daily budget. The campaign launched first takes most of it. [HeyReach]
- **The daily limit is a ceiling, not a target.** Fewer may go out.
- HeyReach will not let you pass 40 invites a day or its weekly cap. It also says LinkedIn's own weekly limit can be lower. [HeyReach]

## 3. Lead lists

Ways to import [HeyReach; Video Cgx8HVnGOdY 25:03]:

| Source | How | Needs |
|---|---|---|
| LinkedIn search | Paste the search URL | Nothing extra [Video 5eJpsKv2Hco 4:00] |
| Sales Navigator search or saved list | Paste the URL | Sales Navigator connected. Max 2,500 leads per import per sender [HeyReach] |
| People who reacted to a post | Three dots on the post → Copy link → paste. Any post, not only yours [Video DHnf246o1aw 8:03] | Clean the list after. "Reactions bring in everyone" [Video qI4uWVp06Ag 3:00] |
| Event attendees | Click "Attend" on the event, copy its URL, paste [Video Cgx8HVnGOdY 42:06] | Works on free accounts |
| CSV | Upload and map columns | Profile URL, first name, last name. Extra columns become variables [Video DHnf246o1aw 6:02] |

Tips:
- Smaller, tighter lists beat big ones. The list decides the acceptance rate, and the acceptance rate protects the account.
- In Sales Navigator, the filter "posted on LinkedIn in the last 30 days" targets people who actually use LinkedIn. One practitioner claims 2 to 4 times the acceptance. [Video Cgx8HVnGOdY 24:03, a claim]
- Importing is scraping. Keep it modest: "not a good practice to be scraping more than 1,500 leads per day". [Video 5eJpsKv2Hco 5:00]
- Know each lead's connection level. A list of people you are already connected to needs a different first step. [HeyReach]

## 4. The campaign

Campaigns → create → pick the lead list.

**The list cannot be swapped after launch.** The workaround is to duplicate the campaign. [HeyReach]

### Exclusions

Tick these so nobody is contacted twice [HeyReach]:
- Leads already contacted in other HeyReach campaigns
- Leads another sender has talked to
- Leads on the workspace **blacklist** (Settings → Blacklist): customers, partners, competitors, anyone who asked not to be contacted

### Sequence steps available

- Actions: connection request, message, InMail, view profile, follow, like post, find email
- Conditions: **If connected**, **If open profile** (Sales Navigator only)
- Hand-offs: add to Smartlead, Instantly or EmailBison

HeyReach requires at least 3 hours between two actions. [HeyReach]

### A simple first sequence

Shapes the sources use:

| Source | Sequence |
|---|---|
| HeyReach | View profile and like a recent post → blank invite → first message within 3 hours of acceptance → one follow-up 3 days later [Video qI4uWVp06Ag 7:01] |
| Tim Yakubson | View profile → 2 days → blank invite → if accepted, 2 days → message → 2 to 3 days → second message → end [Video 5eJpsKv2Hco 13:01] |
| Masterclass guest | Blank invite → 1 day → message 1 → 2 days → message 2 → 4 days → message 3 → 30 days → message 4 [Video Cgx8HVnGOdY 60:08] |

Which one depends on the buyer and the offer. Start with **invite, one message, one follow-up**, and add only when there is a reason. What to write is a copy question, outside this file.

### Two settings that silently break campaigns

1. **The wait after the invite.** If it is 1 day, most people accept after the wait has ended. They fall into the "not accepted" branch and never get the message. HeyReach: "set the delay to 7-12 days." [HeyReach]
2. **Warm-up steps capped below the invite step.** If "like post" is limited to 10 a day and comes before the invite, only 10 leads a day reach the invite. Put the step with the higher limit first, and use each warm-up action only once. [HeyReach]

### Withdraw old invites

The connection request step has a scheduled withdrawal option. [HeyReach] HeyReach's video suggests 14 days. [Video qI4uWVp06Ag 12:02] See `03-limits.md` for the range.

### Senders

- Pick one or more senders. With several, the list is split evenly between them. [Video DHnf246o1aw 9:03]
- InMail steps need Sales Navigator on every chosen sender, or the campaign will not launch. [HeyReach]
- HeyReach suggests at most two running campaigns per sender. [HeyReach]
- Think about **who** sends. An invite from a real practitioner in the buyer's field can beat one from a salesperson. [Video qI4uWVp06Ag 7:01]

### Schedule

- Working hours: 8 to 12 hours a day. A 3-hour window is often too short for the random gaps the tool adds. [HeyReach]
- Use the **sender's own** time zone and normal working days. [Video 3UkPL0IfB7I 21:07]
- The campaign has its own time zone setting. Check it.

### Launch small

For the first campaign use a short list (100 to 300 people) and the warm-up limits. Expect it to start slowly: "requests go out a little at a time, people accept over days". [Video qI4uWVp06Ag 11:02] HeyReach says campaigns shorter than 30 days do worse on every number. [Same video, vendor claim]

## 5. Replies

- Unibox shows all senders' conversations. A reply typed there goes out from that sender's profile. [Video DHnf246o1aw 5:02]
- Set it to show only campaign conversations, so private messages stay private. [Video qI4uWVp06Ag 10:01]
- Tag leads (interested, booked, not relevant). Tagged leads can go into a follow-up campaign. [Video DHnf246o1aw 17:04]
- The sequence should stop when someone replies. Check that it does.
- **Speed matters.** LinkedIn replies behave like chat. [Video L1qe3P_GIus 16:05] Decide who answers before launch.
- A person should write real replies. Automation for outreach, humans for conversations. [Video 5CJRwUqJZKE 19:11]

## 6. Alerts and connections to other tools

- Turn on email alerts for disconnects and finished campaigns. [Video 5eJpsKv2Hco 22:02]
- Built-in links: Smartlead, Instantly, Clay, HubSpot, Salesforce, Slack, Zapier, Make, n8n and more. Webhooks and an API are available. [HeyReach]

### Using HeyReach from Claude

HeyReach has an MCP connector, on all plans including the trial. [HeyReach]

1. In HeyReach: Settings → Integrations → **HeyReach MCP Server** → Get MCP Key → copy the **MCP Connection URL**. One URL per workspace.
2. In Claude: add a **custom connector**, paste the URL, choose **No sign-in** (not OAuth).
3. Open the connector's **Permissions** and choose which HeyReach tools Claude may use.

Notes:
- Clicking "New MCP Key" turns off the old one.
- The URL is a key to the workspace. Treat it like a password.
- Good first uses: cleaning a list, reading campaign numbers, drafting reply suggestions. [Video qI4uWVp06Ag 3:00]
- Give Claude read access first. Anything that sends or launches should need the user's yes each time. [Ours]

## Why is it sending fewer invites than I set?

Check in this order [HeyReach]:
1. Is the sender **Available** / connected?
2. Is there a ❄️ (weekly limit hit)?
3. Is the sender in other campaigns that launched earlier?
4. Are working hours too short, or is today not a sending day?
5. Is an earlier step with a lower limit holding leads back?
6. Are there leads left? Look at "Not enrolled yet", "Excluded" and "Failed".
7. If none of these, it may be a Lock. Ask HeyReach support.

More in `09-restrictions-and-errors.md`.

## Never do this

- Never walk a user through screens from memory. Open the current help page.
- Never raise limits to "fix" low sending. Find the cause first.
- Never launch a first campaign with several senders at once. Prove it on one.
