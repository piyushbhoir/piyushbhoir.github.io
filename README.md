# Piyush Bhoir — Developer Portfolio

A lightweight, expandable portfolio built with HTML, CSS and vanilla JavaScript. Content is stored separately in JSON files so projects, skills and monthly updates can be added without redesigning the site.

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named exactly `piyushbhoir.github.io`.
2. Upload the contents of this folder to the repository root (the `index.html` file must be at the root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then save.
6. Wait for the Pages deployment to finish. Your site will be at `https://piyushbhoir.github.io/`.

## Update your portfolio

- Edit `data/profile.json` to update your intro, current focus, skills, email and social links.
- Add or edit project objects in `data/projects.json`. Set `visible` to `true` to show a project. Add a public project URL when available.
- Add a new object to `data/updates.json` for a monthly journal entry. Use an ISO date (`YYYY-MM-DD`); the newest entry appears first.
- Commit and push changes. GitHub Pages will publish the update automatically.

## Preview locally

Because the site loads JSON with `fetch()`, open it through a local server rather than double-clicking `index.html`.

With Python installed, run this from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

- Replace `hello@example.com` in `data/profile.json` with an email address you want public.
- Update your LinkedIn URL in `data/profile.json`.
- Review the sample project details and links in `data/projects.json`.
- Remove any skills you don't yet feel comfortable claiming.
