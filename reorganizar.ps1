# Reorganiza src/ conforme CLAUDE.md. Rodar na raiz do repositorio.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

$pastas = @(
  'src/engine', 'src/components/canvas', 'src/components/ui',
  'src/hooks/verlet', 'src/styles', 'src/types', 'src/utils'
)
foreach ($p in $pastas) { New-Item -ItemType Directory -Force -Path $p | Out-Null }

$movimentos = @(
  @('src/components/AsideModal',          'src/components/ui/AsideModal'),
  @('src/components/Dasboard',            'src/components/ui/Dasboard'),
  @('src/components/Header',              'src/components/ui/Header'),
  @('src/components/NewParticuleModal',   'src/components/ui/NewParticuleModal'),
  @('src/components/ParticuleTable',      'src/components/ui/ParticuleTable'),
  @('src/pages/FirstChart',               'src/components/canvas/FirstChart'),
  @('src/pages/SecondChart',              'src/components/canvas/SecondChart'),
  @('src/pages/Progess',                  'src/components/canvas/Progess'),
  @('src/settings/ChartsConfig.ts',       'src/components/canvas/ChartsConfig.ts'),
  @('src/Context/PaticulesContext.tsx',   'src/hooks/PaticulesContext.tsx'),
  @('src/Context/useActions.ts',          'src/hooks/useActions.ts'),
  @('src/services/hooks/Verlet/useCMparameters.ts',   'src/hooks/verlet/useCMparameters.ts'),
  @('src/services/hooks/Verlet/useVelocityVerlet.ts', 'src/hooks/verlet/useVelocityVerlet.ts'),
  @('src/services/hooks/useAsideModal.ts',             'src/hooks/useAsideModal.ts'),
  @('src/services/hooks/useFirstChartData.ts',         'src/hooks/useFirstChartData.ts'),
  @('src/services/hooks/useGeneratePDF.ts',            'src/hooks/useGeneratePDF.ts'),
  @('src/services/hooks/useNewParticuleModalActions.ts','src/hooks/useNewParticuleModalActions.ts'),
  @('src/services/hooks/useParticuleTable.ts',         'src/hooks/useParticuleTable.ts'),
  @('src/services/hooks/useProgressChartsData.ts',     'src/hooks/useProgressChartsData.ts'),
  @('src/services/hooks/useSecondChartData.ts',        'src/hooks/useSecondChartData.ts'),
  @('src/Interfaces/Types.ts',            'src/types/Types.ts')
)
foreach ($m in $movimentos) {
  git mv $m[0] $m[1]
  if ($LASTEXITCODE -ne 0) { throw "git mv falhou: $($m[0])" }
}

# git rm: nenhum. ARQUIVOS_MORTOS.txt nao lista arquivos obsoletos
# (contem apenas a mensagem do npx pedindo para instalar o knip).

Write-Host 'Reorganizacao concluida. Atualize os imports antes de compilar.'
