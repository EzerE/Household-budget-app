# Home app: setup (Google Sheet as database)

You need: a Google account, and a free place to host the web files (GitHub Pages below).

## 1. Create the sheet and backend (about 5 minutes)
1. In Google Drive, create a new Google Sheet. Name it "Home data". Leave it empty.
2. Open **Extensions > Apps Script**.
3. Delete what is there and paste the whole contents of `Code.gs`.
4. On the first line of settings, change `CHANGE-THIS-TO-A-LONG-SECRET` to your own long secret (20+ random characters). Remember it. Click **Save**.
5. Click **Deploy > New deployment**. Gear icon > **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** and approve the permissions. Google may warn that the app is unverified: click **Advanced**, then continue. It's your own script.
7. Copy the **Web app URL** (ends with `/exec`).

Open that URL in a browser with `?key=YOUR_SECRET` at the end. You should see `{"ok":true,...}`. Without the key you should see `bad key`.

## 2. Host the app (about 5 minutes)
Option A, GitHub Pages: create a new public repository, upload `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, then **Settings > Pages > Deploy from branch > main / root**. Your link will look like `https://USERNAME.github.io/REPO/`. The secret is not in these files, so a public repo is fine.

Option B, Netlify Drop: drag the folder onto app.netlify.com/drop. Check whether the site stays online without creating an account.

## 3. Connect
1. Open the hosted link on your phone (Chrome).
2. Go to the **Settings** tab, paste the Web app URL and the secret, tap **Save and reconnect**.
3. Chrome menu **⋮ > Install app** (or **Add to Home screen**).
4. Send your partner the link, the Web app URL and the secret privately. They do step 3 on their phone.

## Notes
- Data lives in the sheet's `list`, `stock` and `items` tabs. Column C holds the app's data. Edit things in the app, not by hand.
- If you change `Code.gs` later: **Deploy > Manage deployments > edit > New version**.
- "bad key": the secret in Settings doesn't match `Code.gs`.
- "Failed to fetch": the deployment access is not set to **Anyone**, or the URL is wrong.
- Data from the Claude-hosted version does not transfer. Start fresh here.
