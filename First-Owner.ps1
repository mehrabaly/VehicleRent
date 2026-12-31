$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$ref = 'umngneopnolynyadwydb'
Write-Host 'Use after verifying your email and signing in once. Sign into the Supabase CLI with project administrator access.'
npx.cmd --yes supabase@3.8.0 login
if ($LASTEXITCODE -ne 0) { throw 'Login failed.' }
npx.cmd --yes supabase@3.8.0 db query "--remote=$ref" --read-only 'select id,email,access from vr.profiles'
if ($LASTEXITCODE -ne 0) { throw 'Check Supabase project access.' }
$id = [guid](Read-Host 'Paste the UUID beside YOUR verified email to grant the first Owner role')
if ($id -eq [guid]::Empty) { throw 'Missing UUID' }
npx.cmd --yes supabase@3.8.0 db query "--remote=$ref" "update vr.profiles set access='Owner' where id='$id'::uuid and active and not exists (select 1 from vr.profiles where access='Owner') returning email,access"
if ($LASTEXITCODE -ne 0) { throw 'Could not update profile.' }
Write-Host 'Check the returned email and Owner role. If no row was returned, nothing changed. Sign out of the app and back in.'
