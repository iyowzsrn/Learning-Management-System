# Archivio: Personal LMS

A personal learning management system that runs entirely in the browser. There is no login, no server, and no database. It is built for one person and is easy to host for free.

## Features

**Dashboard**
- **Upcoming deadlines:** the priority card at the top, listing unfinished activities by due date.
- **Weekly goal:** how many lessons you have marked as completed out of all your lessons.
- **Study streak:** consecutive study days, with a dot for each day of the current week and an "I studied today" button.
- **Recent uploads:** your latest files, three at a time, with Previous and Next buttons.
- A greeting that changes with the time of day and shows today's date.

**My course**
- One course divided into weekly lessons. Each lesson card shows its files, activities, and progress.
- Inside a lesson you can mark it as completed or delete it, and use four tabs:
  - **Materials:** upload files (PowerPoints, PDFs, documents, images), add links for files that are too big to upload, download or open them, mark favorites, and remove them.
  - **Activities:** tasks with a due date and a status (not started, in progress, done).
  - **Scores:** record a score and its total for each activity or quiz.
  - **Notes:** write separate notes, each saved with its own date and time.

**Personalize**
- Theme: light, dark (black), or auto to follow your device.
- Accent color and course name.
- Backup tools: export a backup, export demo data, import a backup, and reset to demo.

The layout adapts to phones and tablets.

## Project structure

```
Learning-Management-System/
├── README.md          this file
└── lms/
    ├── index.html     page structure
    ├── style.css      all styling
    ├── script.js      all behavior
    ├── demo-data.json optional: content shown to first-time visitors
    └── demo-files/    optional: the files that go with the demo content
```

Keep `index.html`, `style.css`, and `script.js` in the same folder.

## Run it on your computer

Open `lms/index.html` in your browser. Demo data does not load this way, because browsers block it for files opened from disk. Everything else works.

## Deploy on Vercel

1. Put the project on GitHub, with `index.html`, `style.css`, and `script.js` inside the `lms` folder.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other**.
4. Click **Edit** next to **Root Directory** and choose `lms`.
5. Leave the build command and output directory empty, then click **Deploy**.

After that, every time you commit a change to GitHub, Vercel redeploys automatically. If you see a 404 page, check that Root Directory is set to `lms`.

## Where your data is stored

All data stays in the visitor's own browser:

- Lessons, activities, scores, notes, streak, and settings are in `localStorage`.
- Uploaded files are in `IndexedDB`.

This means:

- **A fresh start:** the app opens empty the first time, on every device.
- **Private:** nobody else can see your data, and anyone who opens your link gets their own copy.
- **One browser, one device:** your phone and laptop do not sync.
- **Separate addresses:** a preview link, your live link, and a local file each keep their own data.
- **Clearing site data erases everything.** This includes cookies and site data, and private or incognito windows start empty each time.

## Showing the app to someone else (demo data)

To let a professor or friend see your content, ship a demo copy with the app:

1. In the app, add your lessons, activities, scores, and notes.
2. Go to **Personalize → Export demo data**. This downloads a small file named `demo-data.json` that contains no uploaded files.
3. Create a folder named `demo-files` on your computer and put in it the original files you uploaded. Each file name must match the name shown in the app exactly, including capitals and spaces.
4. Upload `demo-data.json` and the `demo-files` folder into the `lms` folder on GitHub.
5. Open your live link in a private window to check it.

How it works: a first-time visitor automatically gets the content from `demo-data.json`. When they click Download on a file, it is fetched from `demo-files`. Their changes stay in their own browser, and **Personalize → Reset to demo** restores your original content. To update the demo, export new demo data, replace `demo-data.json`, and add any new files.

### Large files

- GitHub's website accepts files up to **25 MB** each, and Git up to **100 MB** each.
- For anything bigger, upload the file to Google Drive, OneDrive, or YouTube, set sharing to "Anyone with the link", and add it in the lesson with **Add link**. Links open in a new tab.

## Backups

- **Export backup** saves everything, including uploaded files, into one file. It works best with small files, and very large files can crash the browser tab. Use **Export demo data** instead when your files are large.
- **Import** (the file chooser in the same card) restores a backup file on any device.
- Export a backup now and then, especially before clearing your browser data.

## Customize

- **Your name in the greeting:** change `USER_NAME` on the first line of `script.js`.
- **Colors:** the theme colors are at the top of `style.css`. The accent color can also be changed in Personalize.
- **Course name:** change it in Personalize.

## Good to know

- **Weekly goal:** a lesson counts once you open it and click **Mark lesson as completed**.
- **Study streak:** it counts days on which you clicked **I studied today**.
- **Deleting:** you can delete lessons, files, and notes. Activities and scores cannot be deleted yet.
- **Fonts:** the app loads Bricolage Grotesque and Figtree from Google Fonts and falls back to your system font when offline.
- **Storage space:** browsers limit how much a site can store, and phones are stricter.
- **Browsers:** use a current version of Chrome, Edge, Firefox, or Safari.

## Troubleshooting

| Problem | What to check |
|---|---|
| The page is empty for a visitor | The file must be named `demo-data.json` and sit in the same folder as `index.html`. Wait for Vercel to finish redeploying. |
| "File not found" when downloading | The file name in `demo-files` must match the name in the app exactly. |
| The browser tab crashes on export | Use **Export demo data** instead of **Export backup**, and link very large files. |
| A 404 page on Vercel | Set **Root Directory** to `lms` in the project settings and redeploy. |
| Old styling after an update | Reload the page, or clear the cache for the site. |
