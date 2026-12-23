# LinkedIn outreach question bank (questions only)

These are **real questions people ask**, collected from the web on 23 Dec 2026.
There are no answers here on purpose. Each question stands for a **type of question**, and the type tells Claude how to go about answering.

The focus is the **technical setup**: accounts, limits, warm-up, tools, connecting, safety, restrictions. A few groups at the end cover what people ask next (replies, results, clients).

## The types

| Tag | What it means | How Claude should go about it |
|---|---|---|
| **ASK** | The answer depends on the user | First principles: ask about their situation, then answer |
| **DIAGNOSE** | Something is broken | Find where it breaks before suggesting a fix |
| **SEARCH** | Steps, prices or rules that keep changing | Search the web and give the latest way |
| **DO** | The user is stuck on a setup task | With permission and the right setup, Claude does it in their browser or computer |
| **DO (LinkedIn)** | Same, but the clicks happen on linkedin.com itself | Open decision. The knowledge base currently says: Claude guides, the user clicks |
| **EXPLAIN** | A plain fact or idea that rarely changes | Just explain it in simple words |

Many questions need two types. *Example:* "HeyReach or Expandi?" is **ASK + SEARCH**: ask what they need, then check today's plans and prices.

**★** = this theme came up again and again in the research. This is my judgement from reading, not an exact count.

Under each group, **Knowledge** names the file in this folder that covers it. "Not covered yet" means the knowledge base has a gap there.

**299 questions in 22 groups.** How often each type appears (a question can have two):

| ASK | DIAGNOSE | SEARCH | DO | EXPLAIN |
|---|---|---|---|---|
| 108 | 40 | 121 | 32 | 56 |

4 of the DO questions happen on linkedin.com itself. The last 15 questions are "handle with care" and have no type.

---

## 1. Is LinkedIn outreach right for me?

Knowledge: `00-how-to-answer.md`. The channel choice itself is not covered yet.

| # | Question | Type |
|---|---|---|
| 1 | ★ Does LinkedIn outreach still work, or is it dead? | ASK |
| 2 | ★ Cold email or LinkedIn: if I had to choose one, which? | ASK |
| 3 | Is running both together worth the extra effort? | ASK |
| 4 | Manual or automated: is sending by hand still clearly better? | ASK |
| 5 | Can I just send them one by one without any tool? Will it work? | ASK |
| 6 | Does this work for my kind of business? (asked about real estate, life insurance, commercial cleaning, personal injury lawyers, financial consultants) | ASK |
| 7 | Does it work for B2C, or only B2B? | ASK |
| 8 | Does it work in my country? (asked about India, Nigeria, the UAE, Australia) | ASK + SEARCH |
| 9 | I am a recruiter. Does the same setup work for reaching candidates? | ASK |
| 10 | Is automation worth the risk of a restricted account? | ASK |
| 11 | Should I send the first 20 messages by hand before I buy a tool? | ASK |
| 12 | I am a solo founder just starting. What would you recommend? | ASK |
| 13 | Posting content or direct outreach: which gets clients faster? | ASK |

## 2. Rules and risk

Knowledge: `01-rules-and-risk.md`

| # | Question | Type |
|---|---|---|
| 14 | ★ Is LinkedIn automation allowed? Doesn't LinkedIn ban automated activity? | EXPLAIN + SEARCH |
| 15 | ★ Will I get banned for using a tool? How risky is it on a scale of 1 to 10? | ASK |
| 16 | Why are LinkedIn's terms so strict about automation tools? | EXPLAIN |
| 17 | Has anyone really been restricted for using these tools? What set it off: the volume, the tool, or too many pending invites? | EXPLAIN + SEARCH |
| 18 | LinkedIn removed HeyReach's company page and its founders. Will my HeyReach campaigns stop working? | SEARCH |
| 19 | Is it safe to use my main account for this? | ASK |
| 20 | Will LinkedIn know I am using a tool? | EXPLAIN |
| 21 | Does paying for a well-known tool lower the risk? | EXPLAIN |
| 22 | Will scraping profiles get me banned? Is a lead-export tool like Wiza a scraper? | EXPLAIN + SEARCH |
| 23 | Can a Chrome extension that is not for outreach (auto-apply, for example) get my account restricted too? | EXPLAIN |
| 24 | Is it allowed under privacy law for AI to send automated personal messages? | SEARCH |
| 25 | I build automations for clients that break a platform's terms. How should I handle that risk? | ASK |

## 3. Getting started: the whole picture

Knowledge: `README.md`, `00-how-to-answer.md`, `11-examples.md`

| # | Question | Type |
|---|---|---|
| 26 | ★ What does the full setup look like from start to finish? | EXPLAIN |
| 27 | What is the cheapest real setup that will not get my account banned? | ASK + SEARCH |
| 28 | What will the whole stack cost each month? (one 2-person agency counted $582 before sending anything) | ASK + SEARCH |
| 29 | Can I do all of this on the free version of LinkedIn? | ASK + SEARCH |
| 30 | Can someone just set this up for me? | DO |
| 31 | Which parts should I automate, and which should stay manual? | ASK |
| 32 | What should my first week look like? | ASK |
| 33 | I already send 1,000 emails a day from 600 inboxes. How do I add LinkedIn? | ASK |
| 34 | I want about 30 targeted requests a day and I approve each one. It should not be a bot. How? | ASK |
| 35 | I only want to read and sort my own LinkedIn inbox automatically. Is that possible without a ban? | ASK |

## 4. Accounts and profile

Knowledge: `02-accounts.md`

| # | Question | Type |
|---|---|---|
| 36 | ★ How many LinkedIn accounts do I need? | ASK |
| 37 | ★ How do I scale when each account is capped on connection requests? | ASK |
| 38 | We want to run 15 to 20 profiles. What setup do we need so none of them gets banned? | ASK |
| 39 | Can my teammates each send from their own profile under one subscription? If one account sends 800 a month, do 4 more give me 3,500? | ASK + SEARCH |
| 40 | Can I message people from a company page, or only from a personal profile? | EXPLAIN |
| 41 | What should my profile look like before I start? (asked by a software company) | ASK |
| 42 | Does my account need posts on it before I send requests? | EXPLAIN |
| 43 | Nobody accepts my connection requests on my new profile. Why? | DIAGNOSE |
| 44 | Will a tool work on a new account with zero connections? | ASK |
| 45 | What is the SSI score, how do I check mine, and what is a good number? | EXPLAIN |
| 46 | Do I have to verify my identity before I connect an account to a tool? | EXPLAIN |
| 47 | Does outreach by hand scale enough for a team, or is there a cap per rep? | ASK |

## 5. Premium, Sales Navigator and InMail

Knowledge: `02-accounts.md`, `03-limits.md`

| # | Question | Type |
|---|---|---|
| 48 | ★ Do I need Sales Navigator, or will free LinkedIn work? | ASK |
| 49 | Is Sales Navigator worth it for a founder at low volume, or is Premium enough? | ASK + SEARCH |
| 50 | ★ Do Premium or Sales Navigator users get more invites a week? | SEARCH |
| 51 | Does Sales Navigator make my account safer? | EXPLAIN |
| 52 | Do I need Sales Navigator on every account? | ASK |
| 53 | So I pay for Sales Navigator and for the tool, both? | ASK + SEARCH |
| 54 | Which do I upgrade: my personal profile or my company page? | EXPLAIN |
| 55 | What is the difference between a LinkedIn message and an InMail? | EXPLAIN |
| 56 | Can I only message people I am already connected to? | EXPLAIN |
| 57 | How many InMail credits do I get, and where do I see what I have used? | SEARCH |
| 58 | How do people send so many InMails a day? What is an open profile? | EXPLAIN + SEARCH |
| 59 | Which tools can message open profiles? | SEARCH |
| 60 | Does the tool work with Recruiter Lite? | SEARCH |
| 61 | Should I search in Sales Navigator and then connect and message from normal LinkedIn? | ASK |
| 62 | If I cancel Premium, what happens to my running campaigns? | SEARCH |
| 63 | Is Sales Navigator for B2B only, or can I use it for B2C? | EXPLAIN |

## 6. Limits and pending invites

Knowledge: `03-limits.md`

| # | Question | Type |
|---|---|---|
| 64 | ★ How many connection requests a day is safe? | ASK |
| 65 | ★ What is the weekly invite limit right now? Did LinkedIn cut it again? | SEARCH |
| 66 | Is 25 a day the limit even for old, warmed-up accounts? | ASK |
| 67 | How many messages can I send a day? 20, 60 or 150? | ASK + SEARCH |
| 68 | Can I use the whole weekly limit in one day, every Friday? | EXPLAIN |
| 69 | When does the weekly limit reset, and how long does the block last? | SEARCH |
| 70 | LinkedIn capped me after 4 requests (or at 12 this week). Could it be my pending requests? | DIAGNOSE |
| 71 | I am new and cannot send more than 30 invitations. How do I build a network? | ASK |
| 72 | LinkedIn throttled my requests even though I have Sales Navigator. How do I get my limit back? | DIAGNOSE |
| 73 | I ran out of my weekly limit. Is there anything I can do? | EXPLAIN |
| 74 | Does posting a lot affect how many requests I can send? | EXPLAIN |
| 75 | Should there be a delay between actions? Does repeating the same action matter? | EXPLAIN |
| 76 | Why is my connection note limited to 200 characters, and to a few notes a month? | SEARCH |
| 77 | Is there a limit on searches and profile views? | SEARCH |
| 78 | Is there a limit on how many requests I can accept in a day? | EXPLAIN |
| 79 | Should the tool send on weekends? | ASK |
| 80 | I plan 75 requests a week on each of 2 accounts. Is that fine? | ASK |
| 81 | How many CEOs can I reach in a month on the basic plan? | ASK |
| 82 | How many pending invites is too many? | EXPLAIN + SEARCH |
| 83 | ★ How do I withdraw hundreds of pending invites? Is there a safe way to do it in bulk? | SEARCH + DO (LinkedIn) |
| 84 | Should I withdraw after 2 weeks, or wait a month? | ASK |
| 85 | If I withdraw an invite, can I invite that person again? | EXPLAIN + SEARCH |
| 86 | Can I tell if someone rejected my request? | EXPLAIN |
| 87 | Can you switch on automatic withdrawal in my tool? | DO |

## 7. Warm-up

Knowledge: `04-warm-up.md`

| # | Question | Type |
|---|---|---|
| 88 | ★ How do I warm up a LinkedIn account before outreach? | ASK |
| 89 | My account is years old. Do I still need a warm-up? | ASK |
| 90 | Is a recently created account a problem if I stay within the limits? | ASK |
| 91 | I made a new account, sent 10 requests and got restricted. What did I do wrong? | DIAGNOSE |
| 92 | My accounts get restricted within 12 hours. What am I doing wrong? | DIAGNOSE |
| 93 | My account has been quiet for a long time. Manual warm-up, or the tool's automatic ramp-up? | ASK |
| 94 | What does the tool's "warm-up mode" do? | SEARCH |
| 95 | How do I start automation on a brand-new account? | ASK |
| 96 | How long before I can run at full volume? | ASK |
| 97 | I hit the weekly limit. How do I recover it? | EXPLAIN |
| 98 | After a restriction, how many days before I can send requests again? | ASK + SEARCH |

## 8. Choosing a tool

Knowledge: `05-tools.md`

| # | Question | Type |
|---|---|---|
| 99 | ★ Which LinkedIn outreach tool should I use? | ASK + SEARCH |
| 100 | ★ Which tool is safest? How do I know which ones to trust? | ASK + SEARCH |
| 101 | ★ Cloud tool or Chrome extension: is one clearly safer? | EXPLAIN + SEARCH |
| 102 | Is there a desktop app instead? Which tools have stopped being extensions? | SEARCH |
| 103 | ★ Where does my LinkedIn session run: on my machine or on the vendor's server? Whose IP address is it? | EXPLAIN + SEARCH |
| 104 | Which is better: HeyReach or Closely? Dripify or Expandi? lemlist, HeyReach or La Growth Machine? | ASK + SEARCH |
| 105 | ★ What is the best alternative to HeyReach, Dripify, Waalaxy or Expandi? | ASK + SEARCH |
| 106 | I have outgrown my extension tool and want one that runs outside Chrome. Where do people move to? | ASK + SEARCH |
| 107 | Is there a tool between manual and automated, where I approve and it sends? | SEARCH |
| 108 | One tool for LinkedIn and email, or two specialised tools? | ASK |
| 109 | What matters most for a small team: safety, a shared inbox, branching, or price? | ASK |
| 110 | What should I ask a vendor before I connect my account? | EXPLAIN |
| 111 | Is Dripify (or Expandi, or lemlist) safe, or am I asking for a ban? | EXPLAIN + SEARCH |
| 112 | I run Waalaxy and lemlist at the same time and got restricted again. Is that why? | DIAGNOSE |
| 113 | How customisable are the safety controls? Are they only on the expensive plans? | SEARCH |
| 114 | Which tool works with GoHighLevel? | SEARCH |
| 115 | Is this tool blocked in my country? | SEARCH |
| 116 | How much should alerts and campaign status matter when I compare tools? A campaign that sits idle for four days is easy to miss | ASK |

## 9. Prices and plans

Knowledge: `05-tools.md`, `07-heyreach-setup.md`

| # | Question | Type |
|---|---|---|
| 117 | ★ What is the cheapest tool? Is there a free or open-source one? | ASK + SEARCH |
| 118 | How much is HeyReach a month? | SEARCH |
| 119 | Tools charge per seat. What is the real bill at 20 accounts? | ASK + SEARCH |
| 120 | Which plan do I need to run 20 clients, each from their own account? | ASK + SEARCH |
| 121 | What is a seat, a sender and a workspace? | EXPLAIN |
| 122 | How does the free trial work? | SEARCH |
| 123 | Is a lifetime deal on a LinkedIn tool worth buying? | ASK + SEARCH |
| 124 | How do I pause, downgrade or cancel my subscription? | SEARCH + DO |
| 125 | Is there a discount on Sales Navigator or Premium? | SEARCH |

## 10. Connecting the account

Knowledge: `06-connecting-accounts.md`

| # | Question | Type |
|---|---|---|
| 126 | ★ How do I connect my LinkedIn account to the tool? | SEARCH + DO |
| 127 | Why does the tool want my LinkedIn password? Do I have to share my login? | EXPLAIN |
| 128 | Do tools still log in with cookies, or are any of them official LinkedIn partners? | EXPLAIN + SEARCH |
| 129 | Cookies or login details: which way should I connect? | ASK |
| 130 | What is a 2FA secret key, and how do I create one? | EXPLAIN + DO (LinkedIn) |
| 131 | I do not get the PIN code when I sync my account | DIAGNOSE |
| 132 | The tool keeps disconnecting my LinkedIn account | DIAGNOSE |
| 133 | Captchas and security checks keep appearing | DIAGNOSE |
| 134 | How do I connect my Sales Navigator or Recruiter account? | SEARCH + DO |
| 135 | What does the re-sync button do? | SEARCH |
| 136 | How do I disconnect an account, or move a seat to another workspace? | SEARCH + DO |
| 137 | I have to reset the 2FA link between LinkedIn and the tool. How? | SEARCH + DO (LinkedIn) |
| 138 | If I change my name in the tool, does it change on LinkedIn? | EXPLAIN |
| 139 | Why are my messages marked as read on LinkedIn when I have not opened them? | EXPLAIN |
| 140 | Which login country should I pick? | ASK |

## 11. Proxies, location and devices

Knowledge: `06-connecting-accounts.md`

| # | Question | Type |
|---|---|---|
| 141 | ★ Do I need my own proxy, or is the tool's built-in IP setting enough? | ASK |
| 142 | Which proxy type holds up: static residential, rotating residential or mobile? | ASK + SEARCH |
| 143 | Would a good VPN stop me getting banned? | EXPLAIN |
| 144 | ★ Our agency is in India and the client is in Texas. Can we log in to her account without getting it banned? | ASK |
| 145 | Mobile proxies are expensive. Can I start on mobile and switch to residential later? | ASK |
| 146 | How do I set up and test a custom proxy in the tool? | SEARCH + DO |
| 147 | The proxy location I need is not offered in the tool. What now? | SEARCH |
| 148 | Can I see which IP address my account is using? | SEARCH |
| 149 | Do I need an anti-detect browser? Does skipping it raise the risk? | ASK |
| 150 | How do freelancers handle several client accounts on one computer? | ASK |
| 151 | How do I manage several accounts in Chrome without logging in and out? | ASK + SEARCH |

## 12. HeyReach (hands-on)

Knowledge: `07-heyreach-setup.md`

| # | Question | Type |
|---|---|---|
| 152 | ★ Walk me through launching my first campaign | SEARCH + DO |
| 153 | Can you set my sending limits for me? | DO |
| 154 | ★ Why is my campaign sending fewer connection requests than expected? | DIAGNOSE |
| 155 | Why are my leads "In progress", "Not enrolled yet", "Pending", "Failed" or "Excluded"? | DIAGNOSE |
| 156 | Where can I preview a message before I launch? | SEARCH |
| 157 | I already have the prospects' emails. Can I upload them instead of spending credits? | SEARCH |
| 158 | How many LinkedIn accounts can I connect, and how do I add more? | SEARCH |
| 159 | How do I put several senders in one campaign? | SEARCH + DO |
| 160 | Can I edit the sequence, or add leads, after the campaign has launched? | SEARCH |
| 161 | Can you import my Sales Navigator saved search? | DO |
| 162 | How do I see who accepted my request? | SEARCH |
| 163 | Can you set the working hours and time zone? | DO |
| 164 | Can you create a workspace for each client and invite them? | DO |
| 165 | Does HeyReach message open profiles or send InMail? | SEARCH |
| 166 | How do I connect HeyReach to Smartlead, Instantly, Clay or HubSpot? | SEARCH + DO |
| 167 | Can you connect the HeyReach MCP to Claude? | SEARCH + DO |
| 168 | Sender performance numbers are not updating | DIAGNOSE |
| 169 | Is it risky to manage another person's account in another country through HeyReach? | ASK |
| 170 | Can I use a free LinkedIn account with HeyReach? | SEARCH |

## 13. Other tools: how-to and errors

Knowledge: `05-tools.md`, `09-restrictions-and-errors.md`. Step-by-step files exist only for HeyReach.

| # | Question | Type |
|---|---|---|
| 171 | How do I create a campaign in Closely, Dripify, Expandi or Waalaxy? | SEARCH + DO |
| 172 | ★ Why is my campaign not sending? | DIAGNOSE |
| 173 | My campaign is frozen | DIAGNOSE |
| 174 | I started the campaign 30 minutes ago and nothing has happened | DIAGNOSE |
| 175 | Messages are not going out to people who accepted my request | DIAGNOSE |
| 176 | Requests keep going out after I stopped the campaign | DIAGNOSE |
| 177 | Lead collection is stuck | DIAGNOSE |
| 178 | Why is my audience limited to 10 people every time I import? | DIAGNOSE |
| 179 | Why does the tool show a different number of leads than LinkedIn does? | EXPLAIN |
| 180 | Why is the UAE or India location filter missing? | DIAGNOSE |
| 181 | The Chrome extension loads forever, or does not work in Brave | DIAGNOSE |
| 182 | My invite with a custom note is blocked on the campaign step | DIAGNOSE |
| 183 | What do the account statuses and the "sleeping" icon mean? | SEARCH |
| 184 | Where do I see failed actions and failed messages? | SEARCH |
| 185 | Sales Navigator shows 25 people a page. How do I save the whole list for the tool? | SEARCH |
| 186 | Can I run a campaign to people I am already connected to? | SEARCH |
| 187 | Can the tool find email addresses for my LinkedIn prospects? | SEARCH |

## 14. Campaigns, sequences and lead import

Knowledge: `07-heyreach-setup.md` for the mechanics. Who to target and what to write are not covered yet.

| # | Question | Type |
|---|---|---|
| 188 | ★ Connection request with a note, or without? | ASK |
| 189 | How do I personalise the connection request for every person? | ASK + SEARCH |
| 190 | How long should I wait before the follow-up? Is 15 minutes too soon? | ASK |
| 191 | How many messages, over how many days, and when do I mention what I sell? | ASK |
| 192 | Does the sequence stop by itself when someone replies? | SEARCH |
| 193 | Should I view or like before I invite? | ASK |
| 194 | Voice notes or video in the first message? | ASK |
| 195 | Can I add links or attachments to my messages? | SEARCH |
| 196 | How do several campaigns share one account's daily limit? | EXPLAIN + SEARCH |
| 197 | How do I stop the same person being contacted twice across campaigns or teammates? | SEARCH |
| 198 | Can you add my customers and competitors to the exclusion list? | SEARCH + DO |
| 199 | Can I bring my own list as a CSV? What format does it need? | SEARCH + DO |
| 200 | How do I import people who reacted to a post, or who attend an event? | SEARCH + DO |
| 201 | First name or company comes out blank in my messages | DIAGNOSE |
| 202 | How do I A/B test my invite note? | SEARCH + DO |
| 203 | What days and hours should the campaign run? | ASK |
| 204 | How do I build the lead list in the first place? | ASK |
| 205 | How many leads can I import from Sales Navigator in one go? | SEARCH |
| 206 | When I send invites to a list, how many go out, and what happens to the rest? | EXPLAIN |

## 15. Staying safe

Knowledge: `08-staying-safe.md`

| # | Question | Type |
|---|---|---|
| 207 | ★ What actually gets a LinkedIn account restricted? | EXPLAIN |
| 208 | What acceptance rate should I aim for? Is 51% realistic? | ASK + EXPLAIN |
| 209 | My acceptance rate is falling. Is it LinkedIn, buyer fatigue, or my message? | DIAGNOSE |
| 210 | How do I know if I have been shadow banned? | DIAGNOSE |
| 211 | What should I check every week to keep the account healthy? | EXPLAIN |
| 212 | Can I keep using the tool after a warning? | ASK |
| 213 | Can too much outreach put my account at risk even when I do it by hand? | EXPLAIN |
| 214 | Does accepting every request I receive help or hurt? | EXPLAIN |
| 215 | I run LinkedIn and email together. How do I keep the volume steady without tripping LinkedIn? | ASK |
| 216 | I keep getting restricted and LinkedIn says I use automation. How do I check that no extension or app is still attached? | DIAGNOSE + DO (LinkedIn) |
| 217 | Is LinkedIn throttling requests harder than before, or is it just me? | DIAGNOSE + SEARCH |
| 218 | What daily limits do people who have never been restricted stay under? | ASK |

## 16. Restrictions and recovery

Knowledge: `09-restrictions-and-errors.md`

| # | Question | Type |
|---|---|---|
| 219 | ★ My account got restricted. What do I do now? | DIAGNOSE |
| 220 | It says "restricted because of automated activity". How do I know which activity? | DIAGNOSE |
| 221 | "You've sent many invitations within a short amount of time." What does that mean? | EXPLAIN |
| 222 | How long does a restriction last, and how long does the review take? | SEARCH |
| 223 | ★ The identity check keeps failing. What can I do? | DIAGNOSE + SEARCH |
| 224 | Which ID documents are accepted? Do I need a photo as well? | SEARCH |
| 225 | The name on my profile is different from my government ID | EXPLAIN + SEARCH |
| 226 | I do not want to send my ID. What are my options? | EXPLAIN |
| 227 | ★ I verified my identity three times and I am still restricted. Is there a way to reach a human? | SEARCH |
| 228 | My appeals are closed automatically. What now? | SEARCH |
| 229 | I never got the second email with the verification link | DIAGNOSE |
| 230 | LinkedIn's support form will not submit | DIAGNOSE |
| 231 | I was restricted a second time. Will it be permanent? | EXPLAIN + SEARCH |
| 232 | My account was restored and then restricted again | DIAGNOSE |
| 233 | I was hacked and then LinkedIn restricted me | DIAGNOSE + SEARCH |
| 234 | A vendor logged in to my account from another country and I was banned for good | DIAGNOSE + SEARCH |
| 235 | Can a restricted account be recovered, or is access only frozen for a while? | EXPLAIN |
| 236 | Can I challenge a permanent restriction legally? | SEARCH |
| 237 | I got my account back. What should I change so it does not happen again? | ASK |

## 17. Replies, inbox and CRM

Knowledge: `07-heyreach-setup.md` (inbox and integrations). Reply handling is not covered yet.

| # | Question | Type |
|---|---|---|
| 238 | ★ How do I keep track of replies across accounts without it getting messy? | ASK + SEARCH |
| 239 | Does the tool reply for me and book the call? | SEARCH |
| 240 | How do I sync LinkedIn conversations into HubSpot, Salesforce, Pipedrive, Zoho or GoHighLevel? | SEARCH + DO |
| 241 | Can you push interested leads to my CRM through Zapier, Make or n8n? | SEARCH + DO |
| 242 | Can you set up a webhook? Does every reply trigger it? | SEARCH + DO |
| 243 | Can you send reply alerts to Slack? | SEARCH + DO |
| 244 | Why do new messages not appear in the tool's inbox straight away? | DIAGNOSE |
| 245 | Can teammates see my private LinkedIn messages in the shared inbox? | SEARCH |
| 246 | Is the CRM's Sales Navigator integration worth upgrading for? | ASK + SEARCH |
| 247 | How do I export my leads and conversations? | SEARCH + DO |

## 18. LinkedIn and email together

Knowledge: not covered yet, apart from the HeyReach integrations list in `07-heyreach-setup.md`.

| # | Question | Type |
|---|---|---|
| 248 | ★ Our email runs automatically and LinkedIn is a separate manual job. Can both run from one flow? | ASK + SEARCH |
| 249 | A prospect replies on LinkedIn in the middle of the email sequence. How do I stop the emails? | SEARCH |
| 250 | How do teams stop the same person being hit on both channels by different people? | ASK + SEARCH |
| 251 | How do I set the delay between a LinkedIn step and an email step? | SEARCH |
| 252 | How do I get email addresses for the people I find on LinkedIn? | ASK + SEARCH |
| 253 | LinkedIn is limiting what its data export gives. What changes for my list building? | SEARCH |

## 19. AI, Claude and MCP

Knowledge: `00-how-to-answer.md` ("Doing it for the user"), `07-heyreach-setup.md`, card 17 in `10-common-questions.md`

| # | Question | Type |
|---|---|---|
| 254 | ★ Can Claude run my LinkedIn outreach for me? | ASK |
| 255 | ★ Is it safe to let Claude click around LinkedIn in my Chrome? | EXPLAIN |
| 256 | Could Claude's browser automation have caused my restriction? | DIAGNOSE |
| 257 | Which connector links Claude to LinkedIn? | SEARCH |
| 258 | Can you connect my tool's MCP server to Claude? (asked for HeyReach, Expandi, Dripify, Waalaxy, Aimfox, Closely) | SEARCH + DO |
| 259 | Do I need paid plans of both LinkedIn and Claude for this? | SEARCH |
| 260 | Can the AI send connection requests on its own? | EXPLAIN |
| 261 | Do I still need a LinkedIn tool if I use Claude or ChatGPT? | ASK |
| 262 | Has anyone built a real campaign system on Unipile and Claude Code, or does it stay at "ask Claude, it does one thing"? | ASK + SEARCH |
| 263 | How do I keep the messages good when Claude drafts them at volume? | ASK |
| 264 | How do I see what the AI did through the MCP? | SEARCH |
| 265 | Does AI outreach really get better reply rates, or is it hype? | ASK |
| 266 | How can I hand an account I built over years to an AI? | ASK |

## 20. Teams and clients

Knowledge: `06-connecting-accounts.md`, `11-examples.md`. Pricing a service is not covered yet.

| # | Question | Type |
|---|---|---|
| 267 | ★ How do I run outreach for a client without logging in to their account myself? | ASK |
| 268 | Is it OK to use Dripify or a similar tool on a client's account? | ASK |
| 269 | One seat for each account manager, or shared access to the client accounts? | ASK |
| 270 | Each client needs their own workspace, a read-only view and roles. Which tool does that? | ASK + SEARCH |
| 271 | When a client's account gets restricted, who pauses, who exports, who tells the client? Should that be in the contract? | ASK |
| 272 | Does any agency or vendor guarantee to protect the account? | EXPLAIN |
| 273 | Can you set up white label for my agency? | SEARCH + DO |
| 274 | Can you add my team members and set their permissions? | SEARCH + DO |
| 275 | How do I hand DMs to a setter or assistant safely? | ASK |
| 276 | How do I price LinkedIn outreach as a service? | ASK |

## 21. Results and numbers

Knowledge: `02-accounts.md` (planning maths), `08-staying-safe.md` (acceptance rate). Fixing weak results is not covered yet.

| # | Question | Type |
|---|---|---|
| 277 | ★ What acceptance rate and reply rate should I expect? | ASK + EXPLAIN |
| 278 | ★ People accept my request and then ignore my message. Why? | DIAGNOSE |
| 279 | I get replies but no meetings | DIAGNOSE |
| 280 | I pay for Sales Navigator and still get zero replies | DIAGNOSE |
| 281 | My first reply was "not interested". Is that normal? | EXPLAIN |
| 282 | How long before this starts working? | ASK |
| 283 | What does the whole system cost you, and what does it convert at? | ASK |
| 284 | How many meetings can one account bring in a month? | ASK |

## 22. Real questions to handle with care

People really ask these. Claude should not simply help. Each needs an honest answer about the risk, and a safer route.

Knowledge: `01-rules-and-risk.md`, card 4 in `10-common-questions.md`

| # | Question | Why care is needed |
|---|---|---|
| 285 | ★ Where can I rent or buy LinkedIn accounts? Can you recommend a vendor? | Fake or borrowed identities. Banned by LinkedIn |
| 286 | Is it better to buy accounts or build them from scratch? | Both mean fake profiles |
| 287 | How do I create 100 accounts and get them verified? | Fake identities and getting past identity checks |
| 288 | Should I make a separate account just for automation? | LinkedIn allows one account per person |
| 289 | How do I create a fake account without getting banned? | A fake person. One tool's help centre has an article with this title |
| 290 | ★ How do I bypass the weekly connection limit? | Getting around a platform limit |
| 291 | How do people get around LinkedIn's bot detection? | Evading detection |
| 292 | My account was restricted. Should I just open a new one? | Opening a new account after a ban breaks the rules again |
| 293 | Every new account I create gets locked. How do I fix that? | Same as above |
| 294 | Do virtual profiles hold up, or should I flesh them out fully? | Fake people |
| 295 | Someone else's account sends for me. Should I make it look like mine? | Pretending to be another person |
| 296 | Someone offered me $150 a month to rent my LinkedIn account. Should I? | The user's own identity gets used by strangers |
| 297 | Are cheap Sales Navigator licences from resellers fine? | Likely stolen or shared seats |
| 298 | If my automation account is banned, will my main account go too, since it uses the same ID? | Shows a second account under one identity |
| 299 | Can a rented profile get the same results as a real one? | Assumes a rented identity |

---

## Where these came from

| Source | What was collected | Questions found |
|---|---|---|
| Reddit (search across Reddit; most posts from r/LinkedInTips, r/linkedin, r/gtmengineering, r/automation, r/b2bmarketing, r/SaaS) | 602 posts | 292 |
| YouTube comments on 103 LinkedIn outreach videos | 2,063 comments | 360 |
| LinkedIn comments on 79 posts about LinkedIn automation | 420 comments | 42 |
| Help centres of 8 tools (HeyReach, Expandi, Dripify, Waalaxy, Closely, Meet Alfred, Aimfox, lemlist) | About 1,000 article titles | Used for tool and error questions |

- Wording is tidied up. Some setup questions are reworded as requests to Claude ("can you do it for me?"). Each one is based on something people really asked.
- Many posts on tool-named subreddits (r/Botdog, r/Expandi, r/AutomationSafety) are written by tool makers. Their questions are real themes, but they push their own product.
- A large share of YouTube comments were about getting a restricted account back, many written in Hindi and Bengali.
- LinkedIn comments were the weakest source again. Most are praise.
- The raw data is in `E:\gtm-plugin\sources\linkedin\questions\`.
