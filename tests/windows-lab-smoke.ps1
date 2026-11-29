$ErrorActionPreference = 'Stop'
function Read-Day([string]$path) {
  $raw = Get-Content -LiteralPath $path -Raw
  $json = $raw -replace '^window\.BTD_DAY = ', '' -replace ';\s*$', ''
  ConvertFrom-Json -InputObject $json
}
$repo = (Get-Location).Path
$d2 = Read-Day (Join-Path $repo 'days/d002.js')
$d3 = Read-Day (Join-Path $repo 'days/d003.js')
function Run-Block($code) { & ([scriptblock]::Create($code)) }
# Dot-source checked-in lab snippets only to retain their $root and CWD in this test scope.
. ([scriptblock]::Create($d2.lab[0].code))
$d2root = $root
if ((Split-Path -Parent $d2root) -ne $HOME) { throw 'D002 root outside HOME' }
. ([scriptblock]::Create($d2.lab[1].code))
if ((Get-Content -LiteralPath './docs/note.txt' -Raw).TrimEnd() -ne 'Hello Baby to Dev') { throw 'D002 wrong note' }
$repeatRejected = $false
try { . ([scriptblock]::Create($d2.lab[1].code)) } catch { if ($_.Exception.Message -like '*docs exists*') { $repeatRejected = $true } else { throw } }
if (-not $repeatRejected) { throw 'D002 repeat did not reject' }
. ([scriptblock]::Create($d2.lab[2].code))
if ((Get-Location).Path -ne $d2root) { throw 'D002 CWD not restored' }
Write-Output 'PASS D002 real Windows sandbox/readback/repeat guard'
Set-Location -LiteralPath $repo
. ([scriptblock]::Create($d3.lab[0].code))
$d3root = $root
if ((Split-Path -Parent $d3root) -ne $HOME) { throw 'D003 root outside HOME' }
if (Test-Path -LiteralPath './hello.js') { throw 'D003 hello already exists' }
Set-Content -LiteralPath './hello.js' -Value $d3.lab[2].examples[1].code -Encoding utf8 -ErrorAction Stop
$output = @(. ([scriptblock]::Create($d3.lab[2].code)))
if ($output -notcontains 'Hello Baby to Dev' -or $output -notcontains 'Exit status: 0') { throw ('D003 first output mismatch: ' + ($output -join '; ')) }
Set-Content -LiteralPath './hello.js' -Value 'console.log("My first program");' -Encoding utf8 -ErrorAction Stop
$output = @(. ([scriptblock]::Create($d3.lab[2].code)))
if ($output -notcontains 'My first program' -or $output -notcontains 'Exit status: 0') { throw 'D003 edited output mismatch' }
Set-Location -LiteralPath $repo
$wrongRejected = $false
try { . ([scriptblock]::Create($d3.lab[2].code)) } catch { if ($_.Exception.Message -like '*Wrong workspace*') { $wrongRejected = $true } else { throw } }
if (-not $wrongRejected) { throw 'D003 wrong workspace not rejected' }
Write-Output 'PASS D003 real Windows Node hello before/after and wrong-workspace guard'
Write-Output 'WINDOWS_LAB_SMOKE_PASS=2; CI only, not learner evidence; runner ephemeral'
