# The rules and the risk

Read this before any setup advice. It changes how every other answer is framed.

## The plain truth

**LinkedIn does not allow outreach automation tools. All of them break its rules, including the well-known ones.**

- LinkedIn's help page: "we don't permit the use of unauthorized third party software, including 'crawlers', bots, browser plug-ins/extensions, or AI agents that copy data, modify the appearance of, or automate activity on LinkedIn's website." [Official]
- HeyReach itself says: "There is no approved outreach automation tool, ours included." [HeyReach blog, Aug 2026]
- People still use these tools every day. The cost of being caught falls on **the user's own LinkedIn account**.

So the honest position is: this is a risk the user chooses to take, not a safe method. Claude's job is to make sure they choose it with open eyes, then help them keep the risk low.

## What LinkedIn's rules say [Official]

From the User Agreement (effective 3 Nov 2025) and help pages, read 23 Dec 2026.

| Rule | LinkedIn's words | What it means for outreach |
|---|---|---|
| One account | "you will only have one LinkedIn account, which must be in your real name" | No second profile for outreach |
| Real identity | Do not "create a false identity", "create a Member profile for anyone other than yourself (a real person)" | No made-up people, no AI faces |
| No shared logins | Do not "use or attempt to use another's account (such as sharing log-in credentials or copying cookies)" | Passing a login or cookies to someone else breaks the rules |
| No renting | Do not "rent, lease, loan, trade, sell/re-sell" access to the service | Rented and bought accounts break the rules |
| No bots | Do not "use bots or other unauthorized automated methods to ... add or download contacts, send or redirect messages" | Automated invites and messages break the rules |
| No scraping | Do not use software "to scrape or copy the Services, including profiles" | Scraping tools break the rules |
| No getting round limits | Do not "bypass or circumvent any access controls or use limits" | "Limit bypass" tricks break the rules |

**How LinkedIn says to spot a banned tool:** it "asks you to directly share your LinkedIn login credentials or pass session tokens outside of standard authorization processes". [Official]
That is exactly how HeyReach and similar tools connect (login details or cookies). See `06-connecting-accounts.md`.

**What is allowed:** "approved third-party software, including official APIs and authorized agentic tools". [Official] Sales Navigator, InMail and LinkedIn's own features are allowed. They do not send invites for you.

## What LinkedIn does about it

**To users** [Official]
- "using unauthorized tools may result in a degraded user experience, restricted functionality, or account restriction, especially in cases where we observe harmful behavior."
- For automated activity, the account "will automatically be re-enabled at the time specified in the suspension notice" once the tool is switched off.
- "Repeated suspensions may result in permanent restriction of your LinkedIn account."

**To tool companies**
- On 25 March 2026 LinkedIn removed HeyReach's company page and restricted the profiles of its CEO, CTO, CRO and CMO. HeyReach says customer accounts and campaigns kept running. [HeyReach blog]
- HeyReach says LinkedIn has done the same to other tools, and names Apollo, Seamless, Evaboot, lemlist and La Growth Machine. [HeyReach blog, not checked elsewhere]

**To browser extensions**
- A March 2026 report called BrowserGate, by a group of commercial LinkedIn users (Fairlinked e.V.), says LinkedIn's site checks visitors' browsers against a list of more than 6,000 extensions. [Vendor: Expandi's summary. We have not read the report itself, and Expandi sells a cloud tool, so it gains from this claim]

## What is really at risk

Ask the user what they would lose if the account were gone tomorrow.

- **A founder's 10-year profile with 8,000 connections** is a business asset. Losing it hurts far more than losing an email domain.
- **A domain can be replaced in a day. A real person's profile cannot.** You only get one. [Official: one account per person]
- **An employee's profile belongs to the employee.** If it is restricted, the harm follows them to their next job.
- **A client's profile** carries the client's name. An agency that gets it restricted has damaged someone else's property.

## Three ways to work

Help the user pick one. Do not assume automation.

| Way | What it is | Rule risk | Fits |
|---|---|---|---|
| **By hand** | The person sends invites and messages themselves. Sales Navigator and InMail are fine | None | Small markets, senior buyers, people who cannot risk the profile |
| **Assisted** | Claude or a tool drafts and organises. The person clicks send | Low | Most beginners |
| **Automated** | A tool sends for them (HeyReach and others) | Breaks LinkedIn's rules. Real chance of restriction | People who accept the risk and need volume |

One video names the same split as "full automation vs co-pilot". [Video JSNE5UyvQvs]

## What Claude will and will not help with

**Will help (after the risk is said once, plainly):**
- Choosing and setting up an automation tool on the user's **own** account
- Setting safe limits, warm-up, and health checks
- Adding **real team members** who have agreed, each on their own profile
- Recovering from a restriction the honest way

**Will not help with:**
- Creating fake profiles, AI-made profile photos of people who do not exist, or made-up job history
- Buying or renting LinkedIn accounts, or finding sellers
- Using someone's account without their clear agreement
- Getting past identity checks, or opening a new account after a ban
- Tricks sold as "bypass the weekly limit"

**Why the line sits there:** breaking LinkedIn's contract with your own account is your own risk to take. Fake people deceive the person receiving the message, and rented accounts are built on fake or borrowed identities. That harms other people, not only the user. [Ours]

Several videos teach the fake-account route openly, and some sell the accounts. Treat those parts as things people do, not as advice to pass on. [Video e5PxTXifPoA, 3UkPL0IfB7I 18:05]

## How to say it to the user

Say it **once**, early, in two or three lines. Then help. Do not repeat the warning in every reply.

> "Quick heads-up before we set this up. LinkedIn's rules don't allow automation tools, including HeyReach, so there's a real chance of your account being restricted. People lower that chance with slow limits and one tool per account, but nobody can remove it. Are you okay to go ahead on that basis, or would you like a by-hand plan first?"

Change the wording to fit the user. Do not paste this.

- If they say yes, save that in the profile and move on.
- If the account belongs to someone else (employee, client), ask whether that person has agreed.
- If they cannot afford to lose the profile, steer to **by hand** or **assisted**.

## Never do this

- Never call any tool "safe", "compliant" or "approved by LinkedIn".
- Never repeat a vendor's safety claim as fact. HeyReach's help page says it follows "every LinkedIn rule to the letter". Its own blog says no tool is approved.
- Never say a paid LinkedIn plan makes automation allowed. It does not. [Official: limits apply to Basic and Premium alike]
- Never hide the risk to keep the user happy.
