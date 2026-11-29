# My Study Space

A personal learning management system that runs entirely in your browser. No login, no server, no database. It is built for one person: you.

## What it does

- **Dashboard:** upcoming deadlines (the priority card), a weekly goal, a study streak, and recent uploads.
- **My course:** one course divided into weekly lessons. Each lesson has four tabs:
  - **Materials:** upload files (PowerPoints, PDFs, documents) and download them again later.
  - **Activities:** track tasks with a due date and a status (not started, in progress, done).
  - **Scores:** record scores for quizzes and activities.
  - **Notes:** save separate notes, each with its own date and time.
- **Personalize:** light, dark (black), or auto theme; accent color; course name.
- **Backup:** export everything (including uploaded files) to one file, and import it back.

## Files

```
study-space/
├── index.html   the page structure
├── style.css    all styling
├── script.js    all behavior (saving, uploads, streak, backup)
└── README.md    this file
```

Keep the first three files in the same folder. `index.html` loads the other two.

## Run it on your computer

Double-click `index.html` to open it in your browser. That is all.

## Host it on Vercel

Vercel serves it as a static site, so there is nothing to build.

**Option A: through GitHub**

1. Put the `study-space` files in a GitHub repository, with `index.html` at the top level of the repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other**. Leave the build command and output directory empty.
4. Click **Deploy**.

**Option B: with the Vercel CLI**

1. Install it with `npm i -g vercel`.
2. Open a terminal inside the `study-space` folder and run `vercel`.
3. Answer the prompts, accepting the defaults.

Every time you update the files and redeploy, the same address keeps working.

## How your data is stored

Everything is saved in **your own browser**, not on Vercel:

- Lessons, activities, scores, notes, streak, and settings are stored in `localStorage`.
- Uploaded files are stored in `IndexedDB`.

This means:

- **A fresh start:** the app opens empty the first time, on every device.
- **Private by default:** nobody else can see your data, and visitors to your link get their own empty copy.
- **One browser, one device:** your phone and laptop do not sync. Use Export and Import to move data between them.
- **Different addresses are separate:** a Vercel preview link, your live link, and the file opened from your computer each keep their own data.
- **Clearing site data erases everything.** This includes clearing cookies and site data, and using private or incognito windows.

### Back up your data

Go to **Personalize → Backup → Export backup** to download a `.json` file containing your data and uploaded files. To restore it, choose that file with the import button in the same card. Export a backup regularly, especially before clearing your browser data.

## Customize it

- **Your name in the greeting:** open `script.js` and change `USER_NAME` on the first line.
- **Colors:** theme colors live at the top of `style.css`. The accent color can also be changed from Personalize.
- **Course name:** change it in Personalize.

## Good to know

- **Weekly goal:** it shows how many lessons you have marked as completed out of all the lessons you added. Open a lesson and click **Mark lesson as completed**.
- **Study streak:** it counts consecutive days on which you clicked **I studied today**.
- **Fonts:** the app loads Bricolage Grotesque and Figtree from Google Fonts. Offline, it falls back to your system font.
- **Storage space:** browsers limit how much a site can store, and phones are stricter. A very large number of big files may eventually fill it.
- **Browsers:** use a current version of Chrome, Edge, Firefox, or Safari.
