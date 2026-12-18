<#
.SYNOPSIS
PowerShell runner for standalone skill repository xnk-temporary-import-reexport.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/xnk-temporary-import-reexport'
)

$ErrorActionPreference = 'Stop'
$SkillId = '267'
$SkillSlug = 'xnk-temporary-import-reexport'
$RepoUrl = 'https://github.com/vbc-official/xnk-temporary-import-reexport.git'

$RequiredInputs = @(
    @{ Field = 'Mục đích TNTX / TXTN'; Detail = 'Kinh doanh TNTX, hay tạm nhập phục vụ dự án/hội chợ, hay tạm xuất để sửa chữa/bảo hành.' },
    @{ Field = 'Thông tin định danh hàng hóa'; Detail = 'Tên hàng, mã HS, số Serial/Model (rất quan trọng để hải quan đối chiếu khi tái xuất/tái nhập lại đúng hàng cũ).' },
    @{ Field = 'Thời hạn dự kiến lưu lại'; Detail = 'Số ngày dự kiến hàng ở Việt Nam hoặc ở nước ngoài (để xin gia hạn nếu cần).' },
    @{ Field = 'Hợp đồng/Thỏa thuận bảo hành hoặc thuê mượn'; Detail = 'Căn cứ pháp lý chứng minh hàng không mua bán đứt đoạn.' }
)
$Checklist = @(
    'Bảng xác định đúng mã loại hình (nhóm G) và chính sách thuế áp dụng.',
    'Bộ hồ sơ khai báo TNTX/TXTN kèm bảng kê chi tiết số Serial/Model.',
    'Lịch theo dõi thời hạn tái xuất/tái nhập và quy trình xin gia hạn.',
    'Checklist thủ tục thanh khoản tờ khai và hoàn thuế (nếu có).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thực hiện thủ tục Tạm nhập - Tái xuất và Tạm xuất - Tái nhập'
            Category = 'Xuất Nhập Khẩu, Hải quan & Logistics'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
