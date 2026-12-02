# Keeps this PC awake while it runs: no sleep and no display sleep. Nothing is changed in the power settings;
# Windows goes back to its normal behaviour the moment the script stops (Ctrl+C, or closing the window).
#
#   powershell -ExecutionPolicy Bypass -File tools\keep-awake.ps1            # until stopped
#   powershell -ExecutionPolicy Bypass -File tools\keep-awake.ps1 -Hours 3   # for three hours
param([double]$Hours = 0)

Add-Type -Namespace Win32 -Name Power -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint esFlags);'

$ES_CONTINUOUS = [uint32]2147483648       # 0x80000000: the request holds until it is cleared
$ES_SYSTEM_REQUIRED = [uint32]1           # the system does not sleep
$ES_DISPLAY_REQUIRED = [uint32]2          # the display does not turn off
$awake = $ES_CONTINUOUS -bor $ES_SYSTEM_REQUIRED -bor $ES_DISPLAY_REQUIRED

$until = if ($Hours -gt 0) { (Get-Date).AddHours($Hours) } else { $null }
$untilText = if ($until) { "until $($until.ToString('HH:mm'))" } else { 'until this script is stopped' }
Write-Host "Keeping the PC awake $untilText. Press Ctrl+C to stop."

try {
  while (-not $until -or (Get-Date) -lt $until) {
    # asked again every half minute, so the request survives anything that resets it
    [void][Win32.Power]::SetThreadExecutionState($awake)
    Start-Sleep -Seconds 30
  }
} finally {
  [void][Win32.Power]::SetThreadExecutionState($ES_CONTINUOUS)
  Write-Host 'Stopped. The PC can sleep again.'
}
