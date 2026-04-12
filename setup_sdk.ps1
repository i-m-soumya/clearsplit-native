$ErrorActionPreference = 'Stop'

Write-Host "Extracting command line tools..."
Expand-Archive -Path "D:\Android\cmdline-tools.zip" -DestinationPath "D:\Android\Sdk\cmdline-tools" -Force

Write-Host "Setting up cmdline-tools directory structure..."
If (Test-Path "D:\Android\Sdk\cmdline-tools\cmdline-tools") {
    Rename-Item -Path "D:\Android\Sdk\cmdline-tools\cmdline-tools" -NewName "latest" -Force
}

$sdkmanager = "D:\Android\Sdk\cmdline-tools\latest\bin\sdkmanager.bat"

Write-Host "Accepting licenses and installing SDK packages..."
cmd.exe /c "echo y| $sdkmanager --licenses"
& $sdkmanager "platform-tools" "platforms;android-34" "build-tools;34.0.0" "emulator" "system-images;android-34;google_apis;x86_64"

Write-Host "Creating AVD..."
$avdmanager = "D:\Android\Sdk\cmdline-tools\latest\bin\avdmanager.bat"
cmd.exe /c "echo no| $avdmanager create avd -n Pixel_API_34 -k `"system-images;android-34;google_apis;x86_64`" --force"

Write-Host "Setting environment variables..."
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "D:\Android\Sdk", "User")
[Environment]::SetEnvironmentVariable("GRADLE_USER_HOME", "D:\Android\gradle", "User")

Write-Host "Updating local.properties..."
"sdk.dir=D:\\Android\\Sdk" | Out-File -FilePath "E:\Projects\OwnProjects\clearsplit-native\android\local.properties" -Encoding utf8

Write-Host "Setup Complete!"
