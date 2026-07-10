#!/usr/bin/env pwsh
# Preparar plan de implementación para una característica

[CmdletBinding()]
param(
    [switch]$Json,
    [switch]$Help
)

$ErrorActionPreference = 'Stop'

# Mostrar ayuda si se solicita
if ($Help) {
    Write-Output "Uso: ./setup-plan.ps1 [-Json] [-Help]"
    Write-Output "  -Json     Muestra resultados en formato JSON"
    Write-Output "  -Help     Muestra este mensaje de ayuda"
    exit 0
}

# Cargar funciones comunes
. "$PSScriptRoot/common.ps1"

# Obtener rutas y variables desde funciones comunes
$paths = Get-FeaturePathsEnv

# Asegurar que exista el directorio de la característica
New-Item -ItemType Directory -Path $paths.FEATURE_DIR -Force | Out-Null

# Copiar plantilla de plan si el plan aún no existe
if (Test-Path $paths.IMPL_PLAN -PathType Leaf) {
    if ($Json) {
        [Console]::Error.WriteLine("El plan ya existe en $($paths.IMPL_PLAN); se omite la copia de plantilla")
    } else {
        Write-Output "El plan ya existe en $($paths.IMPL_PLAN); se omite la copia de plantilla"
    }
} else {
    $template = Resolve-Template -TemplateName 'plan-template' -RepoRoot $paths.REPO_ROOT
    if ($template -and (Test-Path $template)) {
        # Leer el contenido de la plantilla y escribirlo en el plan con UTF-8 sin BOM
        $content = [System.IO.File]::ReadAllText($template)
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($paths.IMPL_PLAN, $content, $utf8NoBom)
        # Emitir el estado de copia como en el script bash equivalente (setup-plan.sh)
        # y enviar a stderr en modo -Json para mantener stdout como JSON puro.
        if ($Json) {
            [Console]::Error.WriteLine("Plantilla de plan copiada a $($paths.IMPL_PLAN)")
        } else {
            Write-Output "Plantilla de plan copiada a $($paths.IMPL_PLAN)"
        }
    } else {
        # Mantener el mismo enrutamiento de salida que el equivalente bash:
        # stderr en -Json (stdout queda JSON puro), stdout en modo normal.
        if ($Json) {
            [Console]::Error.WriteLine("Advertencia: no se encontró la plantilla de plan")
        } else {
            Write-Output "Advertencia: no se encontró la plantilla de plan"
        }
        # Crear un plan básico si no existe la plantilla
        New-Item -ItemType File -Path $paths.IMPL_PLAN -Force | Out-Null
    }
}

# Salida de resultados
if ($Json) {
    $result = [PSCustomObject]@{ 
        FEATURE_SPEC = $paths.FEATURE_SPEC
        IMPL_PLAN = $paths.IMPL_PLAN
        SPECS_DIR = $paths.FEATURE_DIR
        BRANCH = $paths.CURRENT_BRANCH
    }
    $result | ConvertTo-Json -Compress
} else {
    Write-Output "FEATURE_SPEC: $($paths.FEATURE_SPEC)"
    Write-Output "IMPL_PLAN: $($paths.IMPL_PLAN)"
    Write-Output "SPECS_DIR: $($paths.FEATURE_DIR)"
    Write-Output "BRANCH: $($paths.CURRENT_BRANCH)"
}
