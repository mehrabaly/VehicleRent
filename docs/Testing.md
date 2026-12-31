# Verification record
Automated SQL suite uses PGlite with synthetic Auth users. Local browser checks used Chromium, Supabase JS, the loopback HTTP fixture and a fresh database. No real credentials or payments. The screenshot dataset is disposable. Nine passing Node test entries include one parent suite.

|ID|Feature|Test|Expected|Observed|Status|
|---|---|---|---|---|---|
|01|Guest|Read and attempt booking|No customer data, no write|Both enforced|Pass|
|02|Customer|Read and act on another customer|Own data only|Denied cross-customer write|Pass|
|03|Staff|Delete car, confirm conflicting requests and schedule service|Reject restricted and conflicting operations|Rejected|Pass|
|04|Rental|24h plus one minute, issue before agreement, lower mileage, missing charge reason|Two days, reject invalid changes|Rs 24,000 then Rs 24,300 with approved extra|Pass|
|05|Payments|Deposit, duplicate token, overpayment, rent|Only rent lowers due|Rs 24,200 remaining|Pass|
|06|Service|Start, finish, finish again|Blocked then one expense|Rs 1,000 once|Pass|
|07|History|Delete linked vehicle and read after disabling staff|Both denied|Both rejected|Pass|
|08|Invites|Anonymous private read, helper call and service check|Only privileged check allowed|Owner true, staff false|Pass|
|09|Interface|Search Civic, switch themes, request, confirm and issue form|One result, VR-5 confirmed and agreement shown|Observed|Pass|
|10|Office|Return active VR-2, record Rs 500, open receipt and refresh report|Receipt and chart|R-3 and canvas visible|Pass|
|11|Layout|Home at 360, 390, 768, 1024, 1440 and nine office routes at 360, 768, 1024, 1440|No document overflow|No horizontal page overflow|Pass|
|12|Build|Production builds plus standalone HTML file|Both compile, standalone opens owner desk|Observed|Pass|
|13|Hosted|Auth signup, recovery, invites, role changes and live RLS|Verify across browsers|Hosted anonymous fleet and search verified. Signed-in flows checked locally only|Pending|
|14|Operations|Pages Actions, redirects, service monitoring and restore|Hosted exercise|Database online. Pages and redirects pending|Pending|
|15|Coverage|Firefox, Edge, Safari, screen reader, 3-second benchmark, parallel sessions, yearly chart reconciliation|Independent trials|Not run|Pending|
|16|Gateway|Provider approval, rejection and retry|Signed callbacks and reconciliation|Simulator only|Pending|

Run npm test in either repo. To repeat the implementation browser setup in PowerShell set $env:VITE_SUPABASE_URL='http://127.0.0.1:4111' and $env:VITE_SUPABASE_PUBLISHABLE_KEY='sb_publishable_fixture' in a disposable terminal. Run npm run build followed by node tests/fixture.mjs. Open the loopback URL. Sign in as owner@example.test, staff@example.test or customer@example.test with any eight fictional characters. Never publish this fixture build. Close that terminal when finished. Repeat the workflow in README. Verify calendar dates, the amount on the current receipt and separate deposit. Try missing fields, repeated plates, zero or negative values, two simultaneous confirmations and expired sessions. Check error messages without exposing identity data. A local Supabase CLI dry run found no Docker Postgres listener. The SQL suite ran independently inside PGlite.
