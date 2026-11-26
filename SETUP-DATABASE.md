# Connecting AXIOM to a database (Supabase + Vercel)

This takes about 15 minutes. When you finish:

- accounts live on a server, so students can sign in on any device;
- progress syncs automatically between devices;
- payment receipts are stored privately, and you approve them in the admin workspace;
- `admin_axiom` becomes a real administrator that the server checks.

Until you finish, AXIOM keeps working in **browser-only mode**: everything is saved in each visitor's browser.

**How the pieces fit:**

```
browser  ──►  Vercel: api/cloud.js  ──►  Supabase: Postgres tables + private "receipts" bucket
             (holds the secret key)        (locked: no direct access from browsers)
```

The browser never sees a database key. The server function checks every password, session and admin action.

---

## Step 1: Create the Supabase project

1. Go to **https://supabase.com** and click **Start your project**. Sign in with GitHub, the same account you use for the AXIOM repository.
2. Click **New project**.
   - **Organization:** your personal one is fine.
   - **Project name:** `axiom`
   - **Database password:** click **Generate a password** and save it in a password manager. AXIOM doesn't need it, but you'll want it for later database work.
   - **Region:** pick the closest one to your students. From Uzbekistan, **Central EU (Frankfurt)** or **South Asia (Mumbai)** are good choices.
3. Click **Create new project**, then wait 1–2 minutes until the dashboard is ready.

## Step 2: Create the tables (run the schema)

1. In the left sidebar, open **SQL Editor**.
2. Click **+ New query** (or **New SQL snippet**).
3. On your computer, open `supabase/schema.sql` from this project. Select all of it, copy it, and paste it into the editor.
4. Click **Run** (or press Ctrl/Cmd + Enter).
   - If Supabase warns about a "potentially destructive operation", click **Run this query**. The file only creates tables and locks them down.
   - You should see **Success. No rows returned**.
5. Check the result:
   - **Table Editor** should list `axiom_users`, `axiom_progress` and `axiom_payments`.
   - **Storage** should list a private bucket named `receipts`.

Running the file again is safe, because it only creates what is missing.

## Step 3: Copy two values from Supabase

Open **Project Settings** (the gear icon at the bottom of the sidebar).

1. **Project URL:** go to **Data API** (called **API** in some dashboards) and copy the **Project URL**. It looks like `https://abcdefghijkl.supabase.co`.
2. **Secret key:** go to **API Keys**. Use **one** of these:
   - On the **API Keys** tab, under **Secret keys**, click **Reveal** and copy the key. It starts with `sb_secret_…`.
   - Or, on the **Legacy API keys** tab, copy the **`service_role`** key. It starts with `eyJ…`.

> ⚠️ The secret / service_role key is like a master password for your database.
> Put it **only** in Vercel (Step 4). Never paste it into `js/axiom-config.js` or any other file in the project, never commit it to GitHub, and never send it to anyone.
> Do **not** use the `anon` / `publishable` key here: it won't work, because the tables are locked to it on purpose.

## Step 4: Add three environment variables in Vercel

1. Make a session secret, a random string of at least 32 characters. On a Mac, open Terminal and run:
   ```
   openssl rand -hex 32
   ```
   Copy the 64-character result. Any password generator also works, but use at least 32 characters.
2. Open **https://vercel.com**, then your AXIOM project, then **Settings → Environment Variables**.
3. Add these three variables. For each one, tick **Production**, **Preview** and **Development**.

   | Name | Value |
   |---|---|
   | `SUPABASE_URL` | the Project URL from Step 3, e.g. `https://abcdefghijkl.supabase.co` (no slash at the end) |
   | `SUPABASE_SERVICE_ROLE_KEY` | the secret key from Step 3 (`sb_secret_…` or `eyJ…`) |
   | `AXIOM_SESSION_SECRET` | the random string from point 1 |

4. Click **Save**.
5. **Redeploy**, because environment variables only reach new deployments. Go to **Deployments**, click **⋯** next to the newest deployment, then **Redeploy**, then **Redeploy** again to confirm.

The old variables `AXIOM_ADMIN_PASSWORD_HASH` and `AXIOM_ADMIN_SESSION_SECRET` (for `api/admin.js`) are **not used** any more. You can delete them, and the file too.

## Step 5: Create your admin account

1. Open your site, e.g. `https://your-site.vercel.app`. The sign-in screen should now say *"Your account is saved on the AXIOM server…"*. If it still says *"stored privately in this browser"*, see Troubleshooting below.
2. Click **Create account**:
   - **Username:** `admin_axiom`
   - **Password:** your choice, at least 8 characters.
3. Go back to Supabase, open **SQL Editor**, then **New query**, paste this line and click **Run**:
   ```sql
   update public.axiom_users set role = 'admin' where username = 'admin_axiom';
   ```
   It should say **Success… 1 row affected**. The role is set only here, by you, so nobody else can make themselves admin by picking that name.
4. On the site, sign out and sign in again as `admin_axiom`. **The admin workspace opens by itself.**
5. In the admin workspace, open the **Setup** tab. **Database** should have a green tick.

> 🔐 About the password: `admin_123` will work, but anyone who guesses it can approve payments and see students' receipts.
> Please use a long passphrase instead, like `purple-camel-drinks-tea-at-9`.
> You can change it later in Account → Change password.

## Step 6: Add your payment card

Open `js/axiom-config.js` and fill in:

```js
payment: {
  cardNumber: "8600 1234 5678 9012",   // the card students transfer to
  cardHolder: "ABDUGAFFAROV M.",        // name on the card
  bank: "Uzcard · Kapitalbank",         // optional
  contact: "@axiom_support on Telegram" // optional: where to ask about a payment
},
```

Then publish it:

```
git add .
git commit -m "Payment card and database"
git push
```

Vercel redeploys by itself. The **Setup** tab should now show a green tick for **Payment card**.

## Step 7: Test the whole flow (5 minutes)

1. Open a **private/incognito window**, go to your site, and create a test student, e.g. `test_student`.
2. Click **Go Pro**, choose **Monthly**, and you'll see your card, the amount and the comment `AXIOM @test_student`.
3. Upload any screenshot as the "receipt" and click **Send receipt**. You land on **My payments**, which shows *Waiting for review*.
4. In your normal window (as `admin_axiom`), open the **Admin workspace**. The **Payments** tab has a red **1**.
   - Click **View receipt**, then **Approve · Pro 30 days**.
5. Back in the private window, reload the page. You'll see a **Welcome to AXIOM Pro!** celebration with 300 Ganymedes, the monthly supply drop, 20% off in the shop and the Galaxy skin.
6. To clean up, in **Users** click **End Pro** on the test account, or delete it from inside that account.

---

## How you'll use it day to day

- **Payments tab:** receipts waiting for you. Always check in your bank app that the money really arrived before you click **Approve**.
  - If the amount doesn't match the plan, the card shows a warning.
  - **Reject** asks for a reason, and the student sees it.
- **Users tab:**
  - search students and see their progress;
  - **+ Pro** gives free days, e.g. for a contest winner;
  - **End Pro**, **Suspend** or **Restore** an account;
  - **Reset password** for a student who forgot theirs (there are no emails, so this is how you help them);
  - **Make admin** for a co-founder.
- Approving extends Pro from the day it would have ended, so students who renew early don't lose days.

## What Pro gives (all of it is implemented)

| Perk | Detail |
|---|---|
| ×1.5 Ganymedes | on everything earned by learning; ×3 together with a Double Ganymedes booster |
| Monthly supply drop | 2 streak freezes, 2 h Double Ganymedes, 2 boss shields, 1 mystery chest |
| −20% in the shop | boosters, outfits, skins, trails |
| Safer streaks | hold up to 10 freezes (instead of 5) |
| Double daily gift | every daily-gift Ganymede ×2 |
| Galaxy skin + PRO badge | cosmetic |
| Welcome gift | 300 Ganymedes with each confirmed payment |

Learning is never locked. Every lesson, quiz, boss, textbook page and AI answer is free for everyone. Prices live in `js/u-pay.js` (`UPLANS`, `UPROMO`) **and** `api/cloud.js` (`PLANS`, `PROMO`). If you change a price, change it in both places. The server always recalculates the amount, so a student can't change the price in their browser.

---

## Troubleshooting

| What you see | What to do |
|---|---|
| Sign-in screen still says "stored privately in this browser" | Open `https://your-site/api/cloud?action=status`. • `{"configured":false,"missing":[…]}` means the listed variables are missing or misspelled: fix them in Vercel, then **Redeploy**. • A 404 page means the `api` folder wasn't deployed: check it's in your GitHub repository next to `index.html`. |
| "The database tables are missing…" | Run `supabase/schema.sql` again (Step 2). Make sure you're in the right Supabase project. |
| "Something went wrong" when signing in | In Vercel, open **Deployments**, click the newest one, then **Functions → /api/cloud → Logs**. Lines starting with `[axiom cloud]` show the cause. The usual cause is a wrong key, e.g. you pasted the anon key instead of the secret key. |
| Receipt upload says it couldn't be stored | In Supabase **Storage**, check the private bucket `receipts` exists. If not, re-run the schema. |
| Admin workspace says you're not an admin | Run the `update … set role = 'admin'` line from Step 5 (check the username spelling), then sign out and in. |
| Forgot the admin password | Another admin can reset it in **Users**. If you're the only admin, run `delete from public.axiom_users where username = 'admin_axiom';` in SQL Editor, sign up again, then run the Step 5 `update` line. Deleting the row deletes that account's progress. |
| Site stopped working after a quiet week | Free Supabase projects pause after about a week without activity. Open the Supabase dashboard and click **Restore project**. |
| Students on an old version | The service worker cache is versioned in `sw.js` (`CACHE = "axiom-universe-v19"`). Raise the number when you change files. |

## Good to know

- **Students' existing progress is not lost.** When someone who already had an account in their browser signs in, AXIOM moves that account and its progress to the server automatically. There's also **Account → Save this account online**.
- **Two devices:** progress syncs a few seconds after each change. If both devices changed it, the version with more total XP wins.
- **Costs:** Supabase's free plan (500 MB database, 1 GB file storage) is plenty to start. Vercel's free Hobby plan is meant for non-commercial projects. Once you take payments, check whether Vercel's terms require their Pro plan.
- **Receiving money to a personal card:** check the local rules on accepting payments for a service, and keep a simple record of the payments you approve. The **Approved** filter in the Payments tab is that record.
- **If the secret key ever leaks**, go to Supabase **Settings → API Keys**, create a new secret key and delete the old one (for the legacy `service_role` key, use **Roll**). Then update `SUPABASE_SERVICE_ROLE_KEY` in Vercel and redeploy.
