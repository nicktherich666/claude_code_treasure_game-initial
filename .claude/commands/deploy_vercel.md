Deploy the current project to Vercel and return the live URL. Follow these steps in order:

1. Check if `vercel` CLI is available by running `which vercel`. If not found, install it globally with `npm install -g vercel`.

2. Check if the user is authenticated by running `vercel whoami`. If it returns an error (not logged in), stop and tell the user to run `! vercel login` in the prompt to authenticate, then re-run `/deploy_vercel` afterwards.

3. Create or verify a `vercel.json` file exists in the project root with the correct output directory. This project uses `build/` (not `dist/`). Write the file only if it does not already exist:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "installCommand": "npm install",
  "framework": "vite"
}
```

4. Run the production deployment:
```
vercel --prod --yes
```

5. Parse the output to find the deployment URL (the line starting with `https://`) and report it clearly to the user so they can open it in a browser.
