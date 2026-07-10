#!/usr/bin/env pwsh
# Crear una nueva característica
[CmdletBinding()]
param(
    [switch]$Json,
    [switch]$AllowExistingBranch,
    [switch]$DryRun,
    [string]$ShortName,
    [Parameter()]
    [long]$Number = 0,
    [switch]$Timestamp,
    [switch]$Help,
    [Parameter(Position = 0, ValueFromRemainingArguments = $true)]
    [string[]]$FeatureDescription
)
$ErrorActionPreference = 'Stop'

# Mostrar ayuda si se solicita
if ($Help) {
    Write-Host "Uso: ./create-new-feature.ps1 [-Json] [-DryRun] [-AllowExistingBranch] [-ShortName <name>] [-Number N] [-Timestamp] <descripción de la característica>"
    Write-Host ""
    Write-Host "Opciones:"
    Write-Host "  -Json               Salida en formato JSON"
    Write-Host "  -DryRun             Calcula nombre y rutas sin crear directorios ni archivos"
    Write-Host "  -AllowExistingBranch  Reutiliza un directorio existente si ya existe"
    Write-Host "  -ShortName <name>   Proporciona un nombre corto personalizado (2-4 palabras)"
    Write-Host "  -Number N           Especifica manualmente el número de rama (anula autodetección)"
    Write-Host "  -Timestamp          Usa prefijo de fecha y hora (YYYYMMDD-HHMMSS) en vez de numeración secuencial"
    Write-Host "  -Help               Muestra este mensaje de ayuda"
    Write-Host ""
    Write-Host "Ejemplos:"
    Write-Host "  ./create-new-feature.ps1 'Agregar sistema de autenticación de usuarios' -ShortName 'user-auth'"
    Write-Host "  ./create-new-feature.ps1 'Implementar integración OAuth2 para API'"
    Write-Host "  ./create-new-feature.ps1 -Timestamp -ShortName 'user-auth' 'Agregar autenticación de usuarios'"
    exit 0
}

# Verificar que se proporcionó descripción de la característica
if (-not $FeatureDescription -or $FeatureDescription.Count -eq 0) {
    Write-Error "Uso: ./create-new-feature.ps1 [-Json] [-DryRun] [-AllowExistingBranch] [-ShortName <name>] [-Number N] [-Timestamp] <descripción de la característica>"
    exit 1
}

$featureDesc = ($FeatureDescription -join ' ').Trim()

# Validar que la descripción no quede vacía tras recortar espacios
if ([string]::IsNullOrWhiteSpace($featureDesc)) {
    Write-Error "Error: la descripción de la característica no puede estar vacía ni contener solo espacios"
    exit 1
}

function Get-HighestNumberFromSpecs {
    param([string]$SpecsDir)

    [long]$highest = 0
    if (Test-Path $SpecsDir) {
        Get-ChildItem -Path $SpecsDir -Directory | ForEach-Object {
            # Coincidir con prefijos secuenciales (>=3 dígitos), omitiendo directorios con marca temporal.
            if ($_.Name -match '^(\d{3,})-' -and $_.Name -notmatch '^\d{8}-\d{6}-') {
                [long]$num = 0
                if ([long]::TryParse($matches[1], [ref]$num) -and $num -gt $highest) {
                    $highest = $num
                }
            }
        }
    }
    return $highest
}

function ConvertTo-CleanBranchName {
    param([string]$Name)

    return $Name.ToLower() -replace '[^a-z0-9]', '-' -replace '-{2,}', '-' -replace '^-', '' -replace '-$', ''
}
# Cargar funciones comunes (incluye Get-RepoRoot y Resolve-Template)
. "$PSScriptRoot/common.ps1"

# Usar funciones de common.ps1 que priorizan .specify
$repoRoot = Get-RepoRoot

Set-Location $repoRoot

$specsDir = Join-Path $repoRoot 'specs'
if (-not $DryRun) {
    New-Item -ItemType Directory -Path $specsDir -Force | Out-Null
}

# Función para generar nombre de rama con filtrado de palabras vacías y longitud
function Get-BranchName {
    param([string]$Description)

    # Palabras vacías comunes a filtrar
    $stopWords = @(
        'i', 'a', 'an', 'the', 'to', 'for', 'of', 'in', 'on', 'at', 'by', 'with', 'from',
        'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
        'do', 'does', 'did', 'will', 'would', 'should', 'could', 'can', 'may', 'might', 'must', 'shall',
        'this', 'that', 'these', 'those', 'my', 'your', 'our', 'their',
        'want', 'need', 'add', 'get', 'set'
    )

    # Convertir a minúsculas y extraer palabras (solo alfanuméricas)
    $cleanName = $Description.ToLower() -replace '[^a-z0-9\s]', ' '
    $words = $cleanName -split '\s+' | Where-Object { $_ }

    # Filtrar palabras: quitar palabras vacías y palabras < 3 caracteres
    # (excepto si aparecen como siglas en mayúsculas en el original)
    $meaningfulWords = @()
    foreach ($word in $words) {
        # Omitir palabras vacías
        if ($stopWords -contains $word) { continue }

        # Conservar palabras de longitud >= 3 o siglas en mayúsculas en el original
        if ($word.Length -ge 3) {
            $meaningfulWords += $word
        } elseif ($Description -cmatch "\b$($word.ToUpper())\b") {
            # Conservar palabras cortas solo si aparecen en mayúsculas en el original.
            # Se usa -cmatch para comparación sensible a mayúsculas, alineada con bash.
            $meaningfulWords += $word
        }
    }

    # Si hay palabras significativas, usar las primeras 3-4
    if ($meaningfulWords.Count -gt 0) {
        $maxWords = if ($meaningfulWords.Count -eq 4) { 4 } else { 3 }
        $result = ($meaningfulWords | Select-Object -First $maxWords) -join '-'
        return $result
    } else {
        # Volver a la lógica original si no se encuentran palabras significativas
        $result = ConvertTo-CleanBranchName -Name $Description
        $fallbackWords = ($result -split '-') | Where-Object { $_ } | Select-Object -First 3
        return [string]::Join('-', $fallbackWords)
    }
}

# Generar nombre de rama
if ($ShortName) {
    # Usar nombre corto proporcionado y normalizar
    $branchSuffix = ConvertTo-CleanBranchName -Name $ShortName
} else {
    # Generar a partir de la descripción con filtrado inteligente
    $branchSuffix = Get-BranchName -Description $featureDesc
}

# Advertir si se especifican -Number y -Timestamp al mismo tiempo.
# Se usa ContainsKey (no `-ne 0`) para detectar también `-Number 0` explícito.
if ($Timestamp -and $PSBoundParameters.ContainsKey('Number')) {
    Write-Warning "[specify] Advertencia: -Number se ignora cuando se usa -Timestamp"
    $Number = 0
}

# Determinar prefijo de rama
if ($Timestamp) {
    $featureNum = Get-Date -Format 'yyyyMMdd-HHmmss'
    $branchName = "$featureNum-$branchSuffix"
} else {
    # Determinar número de rama desde directorios existentes.
    # Solo autodetectar cuando no se proporcionó -Number.
    if (-not $PSBoundParameters.ContainsKey('Number')) {
        $Number = (Get-HighestNumberFromSpecs -SpecsDir $specsDir) + 1
    }

    $featureNum = ('{0:000}' -f $Number)
    $branchName = "$featureNum-$branchSuffix"
}

# GitHub impone un límite de 244 bytes para nombres de rama
# Validar y truncar si es necesario
$maxBranchLength = 244
if ($branchName.Length -gt $maxBranchLength) {
    # Calcular cuánto recortar del sufijo
    # Considerar longitud del prefijo: timestamp (15)+guion(1)=16, o secuencial (3)+guion(1)=4
    $prefixLength = $featureNum.Length + 1
    $maxSuffixLength = $maxBranchLength - $prefixLength

    # Recortar sufijo
    $truncatedSuffix = $branchSuffix.Substring(0, [Math]::Min($branchSuffix.Length, $maxSuffixLength))
    # Quitar guion final si el recorte generó uno
    $truncatedSuffix = $truncatedSuffix -replace '-$', ''

    $originalBranchName = $branchName
    $branchName = "$featureNum-$truncatedSuffix"

    Write-Warning "[specify] El nombre de rama superó el límite de 244 bytes de GitHub"
    Write-Warning "[specify] Original: $originalBranchName ($($originalBranchName.Length) bytes)"
    Write-Warning "[specify] Truncado a: $branchName ($($branchName.Length) bytes)"
}

$featureDir = Join-Path $specsDir $branchName
$specFile = Join-Path $featureDir 'spec.md'

if (-not $DryRun) {
    if ((Test-Path -LiteralPath $featureDir -PathType Container) -and -not $AllowExistingBranch) {
        if ($Timestamp) {
            Write-Error "Error: El directorio de la característica '$featureDir' ya existe. Ejecuta de nuevo para obtener otra marca temporal o usa otro -ShortName."
        } else {
            Write-Error "Error: El directorio de la característica '$featureDir' ya existe. Usa otro nombre o especifica un número diferente con -Number."
        }
        exit 1
    }

    New-Item -ItemType Directory -Path $featureDir -Force | Out-Null

    if (-not (Test-Path -PathType Leaf $specFile)) {
        $template = Resolve-Template -TemplateName 'spec-template' -RepoRoot $repoRoot
        if ($template -and (Test-Path $template)) {
            # Leer contenido de plantilla y escribir spec con UTF-8 sin BOM
            $content = [System.IO.File]::ReadAllText($template)
            $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
            [System.IO.File]::WriteAllText($specFile, $content, $utf8NoBom)
        } else {
            # Alinear con create-new-feature.sh: advertir por stderr y luego crear
            # un archivo spec vacío para que la ausencia de plantilla no pase desapercibida.
            [Console]::Error.WriteLine("Advertencia: no se encontró la plantilla spec; se creó un spec vacío")
            New-Item -ItemType File -Path $specFile -Force | Out-Null
        }
    }

    # Persistir en .specify/feature.json para que comandos posteriores encuentren la característica
    Save-FeatureJson -RepoRoot $repoRoot -FeatureDirectory $featureDir

    # Establecer variables de entorno para la sesión actual
    $env:SPECIFY_FEATURE = $branchName
    $env:SPECIFY_FEATURE_DIRECTORY = $featureDir
}

if ($Json) {
    $obj = [PSCustomObject]@{
        BRANCH_NAME = $branchName
        SPEC_FILE = $specFile
        FEATURE_NUM = $featureNum
    }
    if ($DryRun) {
        $obj | Add-Member -NotePropertyName 'DRY_RUN' -NotePropertyValue $true
    }
    $obj | ConvertTo-Json -Compress
} else {
    Write-Output "BRANCH_NAME: $branchName"
    Write-Output "SPEC_FILE: $specFile"
    Write-Output "FEATURE_NUM: $featureNum"
    if (-not $DryRun) {
        Write-Output "SPECIFY_FEATURE establecido en: $branchName"
        Write-Output "SPECIFY_FEATURE_DIRECTORY establecido en: $featureDir"
    }
}
