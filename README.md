# Saira Portfolio — Ismat Saira Gillani

Personal portfolio site built with React + Vite. Showcases data analysis, BI, and AI engineering work, plus an embedded live demo of the NexusAI enterprise RAG platform.

**Tech stack:** React 18 · Vite 5 · GSAP 3 · D3.js v7 · Three.js r128 · Vanilla CSS

---

## Table of Contents

1. [Before you start — install the tools](#before-you-start)
2. [Run locally](#run-locally)
3. [Push to GitHub](#push-to-github)
4. [Deploy to Vercel — Dashboard method (easiest)](#deploy-to-vercel--dashboard-method)
5. [Deploy to Vercel — CLI method (terminal commands)](#deploy-to-vercel--cli-method)
6. [Update the live site after changes](#update-the-live-site-after-changes)
7. [Custom domain (optional)](#custom-domain-optional)
8. [Common edits](#common-edits)
9. [Troubleshooting](#troubleshooting)

---

## Before you start

You need these installed on your computer **before anything else**.  
Click each link, download the installer, and run it with all default options.

| Tool | What it does | Download |
|---|---|---|
| **Node.js 18+** | Runs the dev server and build | https://nodejs.org (click "LTS") |
| **Git** | Version control, needed to push to GitHub | https://git-scm.com/downloads |
| **VS Code** (optional) | Code editor with a built-in terminal | https://code.visualstudio.com |

After installing, open a terminal (PowerShell on Windows, Terminal on Mac) and confirm:

```bash
node --version
# should print something like: v20.11.0

git --version
# should print something like: git version 2.44.0
```

If either command says "not found", re-install that tool and restart the terminal.

---

## Run locally

Open a terminal, navigate to this project folder, then:

```bash
# Step 1 — install all libraries (only needed once, or when package.json changes)
npm install

# Step 2 — start the live dev server
npm run dev
```

You will see output like:

```
  VITE v5.4.21  ready in 1200 ms
  ➜  Local:   http://localhost:5173/
```

Open your browser and go to **http://localhost:5173** — the site loads.  
Every time you save a file it hot-reloads instantly without refreshing.

Press `Ctrl + C` in the terminal to stop the server.

---

## Push to GitHub

> You only do this **once** to set up the repo. After that, each update is just 3 commands.

### First-time setup

**1. Create a GitHub account** (if you don't have one)  
Go to https://github.com and sign up for free.

**2. Create a GitHub Personal Access Token** (needed to push code)  

GitHub no longer accepts passwords. A token is like a temporary password.

- Go to https://github.com/settings/tokens
- Click **Generate new token → Generate new token (classic)**
- Give it a name like `portfolio-push`
- Set **Expiration** to 90 days (or No expiration)
- Check the box next to **repo** (gives full repo access)
- Scroll down, click **Generate token**
- **Copy the token immediately** — it won't show again. Paste it somewhere safe.

**3. Open a terminal in the project folder**

On Windows: open File Explorer → go to `d:\Portfolio` → right-click → "Open in Terminal" (or PowerShell).  
Or type `cd d:\Portfolio` in any terminal window.

**4. Run these commands one by one:**

```bash
# Initialize git tracking in this folder
git init

# Rename the default branch to "main"
git branch -M main

# Stage all files for the first commit
git add .

# Create the first commit (the message in quotes is just a label)
git commit -m "Initial commit — portfolio v3"

# Connect this folder to your GitHub repo
git remote add origin https://github.com/hamzabasharat26/Saira-portfolio.git

# Push to GitHub (this uploads your code)
git push -u origin main
```

When Git asks for your **username**, type your GitHub username.  
When Git asks for your **password**, paste the Personal Access Token you copied above (not your actual GitHub password).

**5. Verify it worked**

Go to https://github.com/hamzabasharat26/Saira-portfolio in your browser. You should see all the files listed there.

---

### Already have an existing repo with conflicts?

If you see: `error: failed to push some refs` — the remote repo already has commits.  
Fix it with:

```bash
git pull origin main --allow-unrelated-histories --no-edit
git push -u origin main
```

---

## Deploy to Vercel — Dashboard method

This is the easiest way — no command line needed after GitHub is set up.

**Step 1 — Sign up / log in to Vercel**

- Go to https://vercel.com
- Click **Sign Up**
- Choose **Continue with GitHub**
- Authorize Vercel to access your GitHub account

**Step 2 — Import the project**

- On the Vercel dashboard, click the **Add New…** button (top right)
- Select **Project**
- You'll see a list of your GitHub repos
- Find **hamzabasharat26/Saira-portfolio** and click **Import**

**Step 3 — Configure the build (everything is already correct)**

Vercel will show a "Configure Project" screen. Check these settings match:

| Setting | Value |
|---|---|
| Framework Preset | **Vite** (Vercel auto-detects this) |
| Root Directory | `.` (leave blank / dot) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

You do **not** need to change anything. Leave all defaults.

**Step 4 — Click Deploy**

- Scroll down and click the **Deploy** button
- Vercel shows a live build log — you can watch it run
- It takes about 60–90 seconds
- When done, you see a **Congratulations** screen with a green checkmark

**Step 5 — Open your live site**

Click the **Visit** button or the preview image on the success screen.  
Your site is live at a URL like: `saira-portfolio-abc123.vercel.app`

You can rename this URL in **Project → Settings → Domains**.

---

## Deploy to Vercel — CLI method

If you prefer to deploy entirely from the terminal:

**Step 1 — Install the Vercel CLI**

```bash
npm install -g vercel
```

Verify it installed:

```bash
vercel --version
# should print something like: Vercel CLI 39.x.x
```

**Step 2 — Log in to Vercel from the terminal**

```bash
vercel login
```

- It will ask for your email address
- Vercel sends a verification email — open it and click **Verify**
- The terminal shows: `Success! Email authentication configured for your account`

**Step 3 — Deploy the project**

Make sure you are in the project folder (`d:\Portfolio`), then:

```bash
vercel
```

Vercel asks you a few questions — answer exactly like this:

```
? Set up and deploy "d:\Portfolio"? → press Enter (Yes)
? Which scope do you want to deploy to? → press Enter (your account name)
? Link to existing project? → type N, press Enter (No — create new)
? What's your project's name? → type saira-portfolio, press Enter
? In which directory is your code located? → press Enter (current folder, dot)
? Want to modify these settings? → press Enter (No)
```

Vercel builds and deploys. At the end it prints your live URL:

```
✅  Production: https://saira-portfolio.vercel.app
```

**Step 4 — All future deployments from the terminal**

After the first deploy, every future deploy is just one command:

```bash
vercel --prod
```

Run this from the `d:\Portfolio` folder whenever you want to publish a new version.

---

## Update the live site after changes

Every time you edit the code and want the live site to reflect the changes:

### If you're using the Dashboard method (GitHub → auto-deploy)

```bash
# Save your changes in VS Code or any editor, then in the terminal:
git add .
git commit -m "describe what you changed, e.g. updated resume pdf"
git push
```

That's it. Vercel detects the push to GitHub and automatically rebuilds and redeploys.  
Check https://vercel.com/dashboard to watch the deployment progress.  
The live site updates in about 60–90 seconds.

### If you're using the CLI method

```bash
# After saving your changes:
vercel --prod
```

---

## Custom domain (optional)

If you own a domain like `sairagillani.com` and want the portfolio at that address:

1. Go to https://vercel.com/dashboard
2. Click your project → **Settings** → **Domains**
3. Type your domain name → click **Add**
4. Vercel shows you DNS records to add (usually two: an A record and a CNAME)
5. Log in to wherever you bought the domain (GoDaddy, Namecheap, Google Domains, etc.)
6. Go to DNS settings and add those exact records
7. Wait 5–30 minutes for DNS to propagate — then your domain points to the portfolio

---

## Common edits

| What to change | File to open |
|---|---|
| Add / edit a project | `src/data/projects.js` |
| Add a skill | `src/data/skills.js` |
| Add a job or education | `src/data/experience.js` |
| Change colors or theme | `:root` and `html.light` in `src/index.css` |
| Replace the resume | Overwrite `public/resume.pdf` (keep the exact filename) |
| Add a gallery image | Drop file into `public/images/`, then add an entry in `src/components/Gallery.jsx` |
| Change contact email / links | `src/components/Contact.jsx` and `src/components/Footer.jsx` |

After any edit: save the file → the local dev server reloads instantly.  
To publish: `git add . && git commit -m "what changed" && git push`

---

## Troubleshooting

---

**`git push` says "rejected" or "failed to push some refs"**

The GitHub repo already has commits that aren't in your local copy. Run:

```bash
git pull origin main --allow-unrelated-histories --no-edit
git push -u origin main
```

---

**Git asks for a password and your GitHub password doesn't work**

GitHub stopped accepting passwords in 2021. You need a Personal Access Token.  
Follow the token creation steps in the [Push to GitHub](#push-to-github) section above.

---

**`vercel` command not found after `npm install -g vercel`**

On Windows, global npm packages sometimes aren't on your PATH. Try:

```bash
npx vercel
```

Or restart your terminal after installing, then try `vercel` again.

---

**Vercel build fails with "Cannot find module" or "Module not found"**

Run these locally, then push again:

```bash
npm install
git add package-lock.json
git commit -m "fix: update lockfile"
git push
```

---

**Images broken in production but work fine locally**

Vercel runs on Linux, which is **case-sensitive** for file names.  
`Home.png` and `home.png` are different files on Linux but the same on Windows.  
Double-check that the file names in `src/data/projects.js` and `src/components/Gallery.jsx`  
**exactly match** (including capital letters) the actual files in `public/images/`.

---

**The site shows a white flash before loading (dark mode flicker)**

This is already prevented. The `<html style="background:#050914">` in `index.html`  
sets the dark background before any CSS or JS loads.  
If you change the background color, update that inline style to match.

---

**Vercel deployment succeeded but the page shows a 404**

Your `vercel.json` file has the SPA rewrite rule that fixes this.  
Make sure `vercel.json` was committed and pushed to GitHub:

```bash
git status
# if vercel.json shows as untracked or modified:
git add vercel.json
git commit -m "add vercel config"
git push
```

---

**How do I see build errors on Vercel?**

1. Go to https://vercel.com/dashboard
2. Click your project
3. Click the **Deployments** tab
4. Click the failed deployment (shows a red X)
5. Click **Build Logs** to see the full error output

---

**I want to roll back to a previous version**

1. Go to Vercel dashboard → your project → **Deployments**
2. Find the deployment you want to restore
3. Click the **⋯** menu next to it → **Promote to Production**

The old version goes live immediately.

---

## Project structure (reference)

```
Portfolio/
├── public/                       ← files served exactly as-is (no processing)
│   ├── images/                   ← all project + gallery images
│   ├── resume.pdf                ← downloadable resume
│   └── nexusai-enterprise.html  ← the NexusAI live demo
├── src/
│   ├── main.jsx                  ← app entry point
│   ├── App.jsx                   ← page layout + scroll observers
│   ├── index.css                 ← all global CSS + design tokens
│   ├── components/
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx              ← D3 chart + Three.js globe live here
│   │   ├── About.jsx
│   │   ├── Work.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Gallery.jsx
│   │   ├── Lightbox.jsx
│   │   ├── Skills.jsx
│   │   ├── TerminalTile.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── D3Chart.jsx
│   │   └── ThreeGlobe.jsx
│   └── data/
│       ├── projects.js           ← edit this to change project cards
│       ├── skills.js             ← edit this to change skill categories
│       └── experience.js        ← edit this to change jobs + education
├── index.html                    ← page shell (add fonts, favicon here)
├── vite.config.js
├── vercel.json                   ← Vercel SPA routing rules
├── .gitignore                    ← files Git should not upload
└── package.json                  ← project dependencies
```
