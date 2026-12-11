# Plano de Estrutura - v2.0.0

> ARQUIVOS_MORTOS.txt nao contem lista de arquivos (so a mensagem do npx pedindo instalacao do knip), entao nenhum arquivo esta marcado para Remover.
> Depois de mover, os imports precisam ser atualizados.

| Arquivo Atual | Novo Caminho | Acao |
|---|---|---|
| src/components/AsideModal/ | src/components/ui/AsideModal/ | Mover |
| src/components/Dasboard/ | src/components/ui/Dasboard/ | Mover |
| src/components/Header/ | src/components/ui/Header/ | Mover |
| src/components/NewParticuleModal/ | src/components/ui/NewParticuleModal/ | Mover |
| src/components/ParticuleTable/ | src/components/ui/ParticuleTable/ | Mover |
| src/pages/FirstChart/index.tsx | src/components/canvas/FirstChart/index.tsx | Mover |
| src/pages/SecondChart/index.tsx | src/components/canvas/SecondChart/index.tsx | Mover |
| src/pages/Progess/ | src/components/canvas/Progess/ | Mover |
| src/settings/ChartsConfig.ts | src/components/canvas/ChartsConfig.ts | Mover (305 linhas: dividir depois) |
| src/Context/PaticulesContext.tsx | src/hooks/PaticulesContext.tsx | Mover |
| src/Context/useActions.ts | src/hooks/useActions.ts | Mover |
| src/services/hooks/Verlet/useCMparameters.ts | src/hooks/verlet/useCMparameters.ts | Mover (extrair fisica para src/engine/ depois) |
| src/services/hooks/Verlet/useVelocityVerlet.ts | src/hooks/verlet/useVelocityVerlet.ts | Mover (extrair fisica para src/engine/ depois) |
| src/services/hooks/useAsideModal.ts | src/hooks/useAsideModal.ts | Mover |
| src/services/hooks/useFirstChartData.ts | src/hooks/useFirstChartData.ts | Mover |
| src/services/hooks/useGeneratePDF.ts | src/hooks/useGeneratePDF.ts | Mover |
| src/services/hooks/useNewParticuleModalActions.ts | src/hooks/useNewParticuleModalActions.ts | Mover |
| src/services/hooks/useParticuleTable.ts | src/hooks/useParticuleTable.ts | Mover |
| src/services/hooks/useProgressChartsData.ts | src/hooks/useProgressChartsData.ts | Mover |
| src/services/hooks/useSecondChartData.ts | src/hooks/useSecondChartData.ts | Mover |
| src/Interfaces/Types.ts | src/types/Types.ts | Mover |
| src/styles/global.ts | src/styles/global.ts | Manter |
| src/routes/routes.tsx | src/routes/routes.tsx | Manter |
| src/App.tsx | src/App.tsx | Manter |
| src/index.tsx | src/index.tsx | Manter |
| src/react-app-env.d.ts | src/react-app-env.d.ts | Manter |
| src/reportWebVitals.ts | src/reportWebVitals.ts | Manter |
