# Creates F121871.zip with the website and the documentation (README.md).
# Run: powershell -ExecutionPolicy Bypass -File make-zip.ps1

$ErrorActionPreference = "Stop"
$facultyNumber = "F121871"
$root = $PSScriptRoot
$zipPath = Join-Path $root "$facultyNumber.zip"

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (Test-Path $zipPath) {
    Remove-Item $zipPath
}

$files = @(
    Get-Item (Join-Path $root "index.html"), (Join-Path $root "menu.html"), (Join-Path $root "reservation.html"), (Join-Path $root "README.md")
    Get-ChildItem (Join-Path $root "css"), (Join-Path $root "js"), (Join-Path $root "images") -File -Recurse
)

# Entries use "/" so the archive opens correctly on every OS
$zip = [System.IO.Compression.ZipFile]::Open($zipPath, "Create")
try {
    foreach ($file in $files) {
        $entryName = "$facultyNumber/" + $file.FullName.Substring($root.Length + 1).Replace("\", "/")
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $file.FullName, $entryName) | Out-Null
    }
}
finally {
    $zip.Dispose()
}

Write-Host "Created $zipPath ($([math]::Round((Get-Item $zipPath).Length / 1KB)) KB)"
