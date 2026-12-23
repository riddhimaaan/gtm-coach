# Technical errors and fixes

These usually have one right fix. Ask only what you need to find the cause.

**Always ask for:** the exact error text, the provider (Google, Microsoft, other), the sending tool, and what changed recently.
**Never ask for** passwords, app passwords or DKIM private keys.

---

## DMARC, SPF and DKIM

### "No DMARC record found"

Check in this order:
1. **Is there a record?** Type TXT, value starting `v=DMARC1; p=none;`
2. **Is the host right?** Many domain hosts add your domain for you. If you type `_dmarc.brand.com`, it becomes `_dmarc.brand.com.brand.com`. Try just `_dmarc`. This is a very common mistake. [Video 0:45–1:02, Official]
3. **Was it added in the right place?** Records must be added where the nameservers point. That may be Cloudflare and not where you bought the domain.
4. **Has it had time?** Allow up to 48 hours.
5. **Is there only one?** Two DMARC records count as none.

*Starting record:* `v=DMARC1; p=none; rua=mailto:dmarc@brand.com`

### "DMARC fails" but SPF and DKIM pass

They pass for the **wrong domain**. This is called alignment. The domain in your From address must match the domain in SPF or DKIM. [Official, Microsoft]

1. Open the received email and view the original message or headers.
2. Compare the From domain with the DKIM domain (`d=`) and the return-path domain.
3. The usual fix is turning on DKIM signing with **your own domain** at your provider.

### SPF problems

- **Two SPF records:** only one is allowed. Join them into one line.
- **Too many lookups:** SPF fails after 10. Remove services you no longer use.
- **Google Workspace only:** `v=spf1 include:_spf.google.com ~all`

### DKIM not passing

- Creating the key is not enough. In Google Admin you must also click **Start authentication**.
- Check the long key was not cut off when pasted.

---

## Bounce codes

| Code or message | Meaning | Fix |
|---|---|---|
| `550 5.1.1` user unknown | Address does not exist | Remove it, verify the list |
| `550 5.7.515` | Microsoft: large sender failing SPF, DKIM or DMARC [Official] | Fix DNS and alignment |
| `550 5.7.708` | Microsoft is blocking your tenant [Official, Smartlead] | Your Microsoft 365 admin must sort it out with Microsoft. Reconnecting will not help |
| `550 5.7.233` | Microsoft tenant passed its daily outside limit [Official] | Send less, wait 24 hours, check licences |
| `534-5.7.9` | Google wants an app password [Official, Smartlead] | See below |
| `421` or `4xx` | Temporary. Slow down | Usually retries. Lower the volume if it repeats |

If a code is not here, look it up on the provider's own site. Do not guess.

---

## Smartlead: a reply is missing [Official, checked Dec 2026]

**Ask first:** which plan are you on, how long ago did they reply, and can you see the reply in the real mailbox?

Check in this order:

1. **Sync delay.** Trial, Base and Popular plans check on a cycle. It can take **1 to 2 hours**. Pro and above is real time. Follow-ups are still safe, because Smartlead checks for a reply before each one.
2. **They answered from another address or a new thread.** Look in **Master Inbox → Untracked Replies**, then use **Associate Leads To**.
   - Needs Pro or higher
   - Shows only the last 7 days
   - Client logins cannot see it
   - Skips emails where you are only in CC or BCC
3. **It is in a folder Smartlead does not read.** It reads Gmail Inbox and Spam, Outlook Inbox and Junk, and only the Inbox for others. Move it back and fix the mail rule.
4. **You use a different reply-to address.** Connect that mailbox to Smartlead too.
5. **Your plan has ended.** Reply fetching stops.

**If the reply is not in the real mailbox either,** it is not a Smartlead display problem. Check forwarding rules and MX records.

Not on Pro? Check the real mailboxes by hand once a day, so replies from other addresses are not missed. [Ours]

---

## Smartlead: mailbox disconnected [Official, checked Dec 2026]

**Smartlead does not email you when this happens.** Check the Disconnected filter regularly.

**Find the reason first:** Sender Accounts → edit the mailbox → **Attention Required** tab.

| It says | Fix |
|---|---|
| Invalid login, invalid password, authentication failed | Password changed. Click **Update Password** |
| Google or Microsoft sign-in problem | Click **Reactivate Account** and sign in |
| Mail service not enabled | Your Google or Microsoft admin must switch mail on |
| `550 5.7.708` or tenant throttled | Your Microsoft admin must solve it with Microsoft |

**Many at once:** Sender Accounts → gear icon → Advanced Settings → **(Re)connect Emails**. Up to 3 times a day, 30 minutes apart. It only retries the saved login, so it cannot fix a wrong password.

**It keeps disconnecting?** Reconnecting only treats the symptom. Look for:
- Emails less than 10 minutes apart
- Campaign and warm-up together above 40 to 50 a day
- A sudden jump in volume
- Two sending tools on one mailbox
- Bounces above 3 to 5%

**What happens to leads:** follow-ups wait for that mailbox. If it cannot be fixed soon, use **More actions → Reallocate mailboxes**.

---

## Gmail: "Application-specific password required" (534-5.7.9) [Official]

1. Turn on 2-Step Verification.
2. Create an app password at `myaccount.google.com/apppasswords`.
3. Paste it in both **Password** and **IMAP Password**.

Easier: connect with Google sign-in (OAuth), so no app password is needed.
Changing the Google password cancels the app password. If the option is missing, a Workspace admin has blocked it.

---

## Everything looks right but emails still go to spam

This is not a setup error. Go to `03-deliverability.md`.
