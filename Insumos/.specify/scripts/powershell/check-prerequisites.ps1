#!/usr/bin/env pwsh

# Script consolidado de verificación de prerrequisitos (PowerShell)
#
# Este script ofrece verificación unificada para el flujo de desarrollo guiado
# por especificaciones. Reemplaza funcionalidad antes distribuida en varios scripts.
#
# Uso: ./check-prerequisites.ps1 [OPCIONES]
#
# OPCIONES:
#   -Json               Salida en formato JSON
#   -RequireTasks       Exigir que exista tasks.md (para fase de implementación)
#   -IncludeTasks       Incluir tasks.md en la lista AVAILABLE_DOCS
#   -PathsOnly          Mostrar solo rutas (sin validación)
#   -Help, -h           Mostrar mensaje de ayuda

[CmdletBinding()]
param(
    [switch]$Json,
    [switch]$RequireTasks,
    [switch]$IncludeTasks,
    [switch]$PathsOnly,
    [switch]$Help
)

$ErrorActionPreference = 'Stop'

# Mostrar ayuda si se solicita
if ($Help) {
    Write-Output @"
Uso: check-prerequisites.ps1 [OPCIONES]

Verificación consolidada de prerrequisitos para el flujo guiado por especificaciones.

OPCIONES:
    -Json               Salida en formato JSON
    -RequireTasks       Exigir que exista tasks.md (fase de implementación)
    -IncludeTasks       Incluir tasks.md en la lista AVAILABLE_DOCS
    -PathsOnly          Mostrar solo variables de ruta (sin validación)
    -Help, -h           Mostrar este mensaje de ayuda

EJEMPLOS:
    # Verificar prerrequisitos de tareas (plan.md requerido)
  .\check-prerequisites.ps1 -Json
  
    # Verificar prerrequisitos de implementación (plan.md + tasks.md requeridos)
  .\check-prerequisites.ps1 -Json -RequireTasks -IncludeTasks
  
    # Obtener solo rutas de la característica (sin validación)
  .\check-prerequisites.ps1 -PathsOnly

"@
    exit 0
}

# Cargar funciones comunes
. "$PSScriptRoot/common.ps1"

# Obtener rutas de la característica.
# En modo -PathsOnly, la resolución debe ser de solo lectura, por eso se usa
# -NoPersist para evitar escribir feature.json (issue #3025).
if ($PathsOnly) {
    $paths = Get-FeaturePathsEnv -NoPersist
} else {
    $paths = Get-FeaturePathsEnv
}

# Si es modo solo-rutas, mostrar rutas y salir (sin validación)
if ($PathsOnly) {
    if ($Json) {
        [PSCustomObject]@{
            REPO_ROOT    = $paths.REPO_ROOT
            BRANCH       = $paths.CURRENT_BRANCH
            FEATURE_DIR  = $paths.FEATURE_DIR
            FEATURE_SPEC = $paths.FEATURE_SPEC
            IMPL_PLAN    = $paths.IMPL_PLAN
            TASKS        = $paths.TASKS
        } | ConvertTo-Json -Compress
    } else {
        Write-Output "REPO_ROOT: $($paths.REPO_ROOT)"
        Write-Output "BRANCH: $($paths.CURRENT_BRANCH)"
        Write-Output "FEATURE_DIR: $($paths.FEATURE_DIR)"
        Write-Output "FEATURE_SPEC: $($paths.FEATURE_SPEC)"
        Write-Output "IMPL_PLAN: $($paths.IMPL_PLAN)"
        Write-Output "TASKS: $($paths.TASKS)"
    }
    exit 0
}

# Validar directorios y archivos requeridos
if (-not (Test-Path $paths.FEATURE_DIR -PathType Container)) {
    [Console]::Error.WriteLine("ERROR: no se encontró el directorio de la característica: $($paths.FEATURE_DIR)")
    $specifyCommand = '/speckit.specify'
    [Console]::Error.WriteLine("Ejecuta primero $specifyCommand para crear la estructura de la característica.")
    exit 1
}

if (-not (Test-Path $paths.IMPL_PLAN -PathType Leaf)) {
    [Console]::Error.WriteLine("ERROR: no se encontró plan.md en $($paths.FEATURE_DIR)")
    $planCommand = '/speckit.plan'
    [Console]::Error.WriteLine("Ejecuta primero $planCommand para crear el plan de implementación.")
    exit 1
}

# Verificar tasks.md si es requerido
if ($RequireTasks -and -not (Test-Path $paths.TASKS -PathType Leaf)) {
    [Console]::Error.WriteLine("ERROR: no se encontró tasks.md en $($paths.FEATURE_DIR)")
    $tasksCommand = '/speckit.tasks'
    [Console]::Error.WriteLine("Ejecuta primero $tasksCommand para crear la lista de tareas.")
    exit 1
}

# Construir lista de documentos disponibles
$docs = @()

# Verificar siempre estos documentos opcionales
if (Test-Path $paths.RESEARCH) { $docs += 'research.md' }
if (Test-Path $paths.DATA_MODEL) { $docs += 'data-model.md' }

# Verificar directorio contracts (solo si existe y tiene archivos)
if ((Test-Path $paths.CONTRACTS_DIR) -and (Get-ChildItem -Path $paths.CONTRACTS_DIR -ErrorAction SilentlyContinue | Select-Object -First 1)) { 
    $docs += 'contracts/' 
}

if (Test-Path $paths.QUICKSTART) { $docs += 'quickstart.md' }

# Incluir tasks.md si se solicitó y existe
if ($IncludeTasks -and (Test-Path $paths.TASKS)) { 
    $docs += 'tasks.md' 
}

# Salida de resultados
if ($Json) {
    # Salida JSON
    [PSCustomObject]@{ 
        FEATURE_DIR = $paths.FEATURE_DIR
        AVAILABLE_DOCS = $docs 
    } | ConvertTo-Json -Compress
} else {
    # Salida de texto
    Write-Output "FEATURE_DIR:$($paths.FEATURE_DIR)"
    Write-Output "AVAILABLE_DOCS:"
    
    # Mostrar estado de cada documento potencial
    Test-FileExists -Path $paths.RESEARCH -Description 'research.md' | Out-Null
    Test-FileExists -Path $paths.DATA_MODEL -Description 'data-model.md' | Out-Null
    Test-DirHasFiles -Path $paths.CONTRACTS_DIR -Description 'contracts/' | Out-Null
    Test-FileExists -Path $paths.QUICKSTART -Description 'quickstart.md' | Out-Null
    
    if ($IncludeTasks) {
        Test-FileExists -Path $paths.TASKS -Description 'tasks.md' | Out-Null
    }
}
