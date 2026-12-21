<#
.SYNOPSIS
    GitHub 사용자명과 저장소 이름을 입력받아 README.md, Colab 노트북(.ipynb), docs/app.js의
    YOUR_USERNAME / YOUR_REPO 플레이스홀더를 한 번에 실제 주소로 치환합니다.
.EXAMPLE
    .\scripts\update_repo_links.ps1 -Username "my-github-id" -Repo "hs-data-science-5days"
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$Username,

    [Parameter(Mandatory = $true)]
    [string]$Repo
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$targets = @(
    "$root\README.md",
    "$root\docs\app.js"
) + (Get-ChildItem -Recurse "$root\notebooks" -Filter "*.ipynb" | Select-Object -ExpandProperty FullName)

$updated = 0
foreach ($file in $targets) {
    if (Test-Path $file) {
        $content = [System.IO.File]::ReadAllText($file, $utf8NoBom)
        $newContent = $content.Replace("YOUR_USERNAME", $Username).Replace("YOUR_REPO", $Repo)
        if ($newContent -ne $content) {
            [System.IO.File]::WriteAllText($file, $newContent, $utf8NoBom)
            Write-Output "✅ 업데이트 완료: $file"
            $updated++
        }
    }
}

Write-Output "`n🎉 총 $updated 개 파일의 GitHub / Colab 링크가 '$Username/$Repo'로 업데이트되었습니다!"
