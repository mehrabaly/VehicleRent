# VehicleRent · Implementation
![VehicleRent home](docs/screens/home.png)

## Start on Windows
Extract the ZIP and double-click **Start.cmd** in the folder with package.json. Node 24 and internet access are required. Keep the terminal open. Alternatively, use VS Code PowerShell in this folder.

```powershell
npm.cmd ci
npm.cmd run dev -- --open
```

Open the address printed by Vite, normally http://localhost:5173/. VS Code Live Server cannot resolve the npm imports. Stop Vite with Ctrl+C.

## Connected database
[VehicleRent on Supabase](https://supabase.com/dashboard/project/umngneopnolynyadwydb) has its own Postgres tables, authentication, six sample vehicles and invite-staff function. The migrations have already run. Replace illustrative inventory and rates before operating. The public browser key in src/services/project.js works without an env file. Only copy .env.example to .env.local if changing projects, and replace both values. Keep service keys and tokens outside the browser and Git.

1. Sign up through **Sign in → Create account**. Verify your email. If the link ends at a different localhost port, reopen the app and sign in once to create your profile.
2. In a second PowerShell terminal, run the command below with a Supabase administrator login. Choose the UUID next to your own verified address. This grants the initial Owner only if none exists. Sign out of VehicleRent and back in.
```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\First-Owner.ps1
```
3. Under Accounts, grant Staff to verified employees. New accounts start as customers. Review Auth URL settings before testing invites or recovery. The local config lists localhost and the intended Pages URL. Compare before applying any remote changes.
```powershell
npx.cmd --yes supabase@3.8.0 config diff --remote=umngneopnolynyadwydb
```
Set the Auth Site URL to the deployed address once published and allow both the local and hosted addresses for redirects. Check mail delivery and reset links before real use.

## Architecture
Vite builds the vanilla JS app. Supabase Auth provides the identity. The rental function checks permissions and writes transactions in a private schema. The invitation function checks the caller before using server privileges. Chart.js renders reports. Manual payment entries persist. The online checkout simulates outcomes and never charges a card.

![Office demonstration with synthetic data](docs/screens/dashboard.png)

## Check and publish
After npm ci, use `npm.cmd test` and `npm.cmd run build`. To publish publicly, review Publish.ps1 and run it in this directory. It requires Git and GitHub CLI. Complete browser authorization as mehrabaly. The script creates the named public repository if missing or uses an existing empty one, pushes main, and requests a Pages workflow deployment. Check Actions for the outcome. It never force-pushes.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Publish.ps1
```

See the [user guide](docs/USER_GUIDE.md), [data model](docs/Design.md), [test record](docs/Testing.md) and [requirements](docs/Traceability.csv). Great Vibes and DM Sans are bundled with their licenses under public/licenses.
Repository target · **mehrabaly/VehicleRent**
