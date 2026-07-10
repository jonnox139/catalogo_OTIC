#!/usr/bin/env pwsh

[CmdletBinding()]
param(
    [switch]$Json,
    [switch]$Help
)

$ErrorActionPreference = 'Stop'

if ($Help) {
    Write-Output "Uso: setup-tasks.ps1 [-Json] [-Help]"
    exit 0
}

# Cargar funciones comunes
. "$PSScriptRoot/common.ps1"

# Obtener rutas de la característica
$paths = Get-FeaturePathsEnv

if (-not (Test-Path $paths.IMPL_PLAN -PathType Leaf)) {
    [Console]::Error.WriteLine("ERROR: no se encontró plan.md en $($paths.FEATURE_DIR)")
    $planCommand = '/speckit.plan'
    [Console]::Error.WriteLine("Ejecuta primero $planCommand para crear el plan de implementación.")
    exit 1
}

if (-not (Test-Path $paths.FEATURE_SPEC -PathType Leaf)) {
    [Console]::Error.WriteLine("ERROR: no se encontró spec.md en $($paths.FEATURE_DIR)")
    $specifyCommand = '/speckit.specify'
    [Console]::Error.WriteLine("Ejecuta primero $specifyCommand para crear la estructura de la característica.")
    exit 1
}

# Construir la lista de documentos disponibles
$docs = @()
if (Test-Path $paths.RESEARCH) { $docs += 'research.md' }
if (Test-Path $paths.DATA_MODEL) { $docs += 'data-model.md' }
if ((Test-Path $paths.CONTRACTS_DIR) -and (Get-ChildItem -Path $paths.CONTRACTS_DIR -ErrorAction SilentlyContinue | Select-Object -First 1)) {
    $docs += 'contracts/'
}
if (Test-Path $paths.QUICKSTART) { $docs += 'quickstart.md' }

# Resolver la plantilla de tareas mediante la pila de prioridades
$tasksTemplate = Resolve-Template -TemplateName 'tasks-template' -RepoRoot $paths.REPO_ROOT
if (-not $tasksTemplate -or -not (Test-Path -LiteralPath $tasksTemplate -PathType Leaf)) {
    $expectedCoreTemplate = Join-Path $paths.REPO_ROOT '.specify/templates/tasks-template.md'
    [Console]::Error.WriteLine("ERROR: No se encontró la plantilla de tareas para la raíz del repositorio: $($paths.REPO_ROOT)`nOrden de resolución de plantillas: overrides -> presets -> extensions -> core.`nUbicación esperada de la plantilla compartida/core: $expectedCoreTemplate`nPara continuar, verifica si 'tasks-template.md' está disponible en '.specify/templates/overrides/', plantillas de preset o de extensión, o restaura las plantillas compartidas/core (por ejemplo, ejecutando de nuevo 'specify init') para que exista '.specify/templates/tasks-template.md'.")
    exit 1
}
$tasksTemplate = (Resolve-Path -LiteralPath $tasksTemplate).Path

# Salida de resultados
if ($Json) {
    [PSCustomObject]@{
        FEATURE_DIR    = $paths.FEATURE_DIR
        AVAILABLE_DOCS = $docs
        TASKS_TEMPLATE = $tasksTemplate
    } | ConvertTo-Json -Compress
} else {
    Write-Output "FEATURE_DIR: $($paths.FEATURE_DIR)"
    Write-Output "TASKS_TEMPLATE: $(if ($tasksTemplate) { $tasksTemplate } else { 'no encontrada' })"
    Write-Output "AVAILABLE_DOCS:"
    Test-FileExists -Path $paths.RESEARCH -Description 'research.md' | Out-Null
    Test-FileExists -Path $paths.DATA_MODEL -Description 'data-model.md' | Out-Null
    Test-DirHasFiles -Path $paths.CONTRACTS_DIR -Description 'contracts/' | Out-Null
    Test-FileExists -Path $paths.QUICKSTART -Description 'quickstart.md' | Out-Null
}
