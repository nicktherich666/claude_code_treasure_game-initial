Deploy the current project to GitHub Pages and return the live URL. Follow these steps in order:

## Step 1 — GitHub CLI
Check if `gh` is available with `which gh`. If not found, install it:
```
brew install gh
```

## Step 2 — GitHub Authentication
Run `gh auth status`. If not authenticated, stop and tell the user to run `! gh auth login` in the prompt, then re-run `/deploy_github_page` afterwards.

## Step 3 — Get GitHub username and repo name
```
gh api user --jq .login
```
The repo name is the project folder name: `claude_code_treasure_game-initial`.

## Step 4 — Initialize git if needed
Check if `.git` exists in the project root. If not:
```
git init
git add -A
git commit -m "initial commit"
```

## Step 5 — Create GitHub repo if needed
Check if a remote named `origin` exists with `git remote -v`. If not:
1. Create a public GitHub repo: `gh repo create claude_code_treasure_game-initial --public --source=. --remote=origin --push`
2. If that fails because the repo already exists, add the remote manually:
   `git remote add origin https://github.com/<username>/claude_code_treasure_game-initial.git`
   then push: `git push -u origin main` (or `master` if that's the branch)

## Step 6 — Set Vite base URL
Read `vite.config.ts`. If it does not already contain a `base:` field, add `base: '/claude_code_treasure_game-initial/',` inside the `defineConfig({...})` object, right after `plugins: [react()],`.

## Step 7 — Install gh-pages package
Check if `gh-pages` is in package.json devDependencies. If not:
```
npm install --save-dev gh-pages
```

## Step 8 — Add deploy script to package.json
Read `package.json`. If there is no `"deploy"` script, add it to the `"scripts"` section:
```
"deploy": "gh-pages -d build"
```

## Step 9 — Build and deploy
```
npm run build
npm run deploy
```

## Step 10 — Report the URL
The live URL will be: `https://<github-username>.github.io/claude_code_treasure_game-initial/`

Note: GitHub Pages may take 1–2 minutes to go live after the first deployment. Tell the user the URL and that they may need to wait briefly.

Also remind the user: if future code changes need to go to GitHub as well, they should commit and push with:
```
git add -A && git commit -m "update" && git push
```
Then re-run `/deploy_github_page` to publish the new build.
