!macro customInstall
  IfFileExists "$INSTDIR\\resources\\chromium\\chrome-win64\\chrome.exe" chromium_exists

  DetailPrint "Chromium runtime not found in package. Downloading..."
  CreateDirectory "$INSTDIR\\resources\\chromium"

  nsExec::ExecToLog 'powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference = ''Stop''; $zip = Join-Path ''$INSTDIR\\resources'' ''chromium.zip''; Invoke-WebRequest -Uri ''https://storage.googleapis.com/chrome-for-testing-public/122.0.6261.128/win64/chrome-win64.zip'' -OutFile $zip; Expand-Archive -Path $zip -DestinationPath ''$INSTDIR\\resources\\chromium'' -Force; Remove-Item $zip -Force"'

chromium_exists:
!macroend
