# Especificacao Tecnica e Visual - Simulador v2.0.0

## 1. Arquitetura de Pastas
- src/engine/ : Calculos fisicos, equacoes, constantes e loop de simulacao (codigo puro, sem UI).
- src/components/canvas/ : Renderizacao grafica, plotagem de graficos e objetos visuais.
- src/components/ui/ : Controles, sliders, botoes e paineis reutilizaveis.
- src/hooks/ : Hooks de estado da simulacao, animacao e temporizadores.
- src/styles/ : Tokens de cores, temas e classes de transicao.
- src/types/ : Interfaces e tipagens compartilhadas.
- src/utils/ : Conversoes de unidades, formatacao numerica e funcoes auxiliares.

## 2. Paleta de Cores Moderna (Padrao Scientific Slate)
- Fundo principal (Background): #0B1120
- Superficies e paineis (Cards): #111827 com borda sutil #1E293B e backdrop-blur
- Texto primario: #F8FAFC | Texto secundario: #94A3B8
- Cor de destaque e controles ativos (Primary): #38BDF8 com hover #0284C7
- Cores semanticas para vetores e graficos fisicos:
  - Velocidade / Positivo: #10B981
  - Aceleracao / Alerta: #F59E0B
  - Forca / Resultante: #F43F5E
  - Trajetoria / Referencia: #818CF8

## 3. Efeitos e Transicoes
- Aplicar transicoes suaves em todos os controles interativos: transition-all duration-200 ease-out.
- Botoes e sliders devem ter feedback visual de hover (leve elevacao ou brilho na borda) e estado active (scale-[0.98]).
- Paineis e modais devem usar entrada suave (fade-in com leve deslocamento vertical).
- No Canvas ou SVG da simulacao, usar interpolacao suave sem comprometer a taxa de quadros (60 FPS).

## 4. Regras de Codigo
- Separar completamente a logica fisica (src/engine/) dos componentes visuais (src/components/).
- Eliminar funcoes e componentes duplicados.
- Arquivos com mais de 250 linhas devem ser divididos por responsabilidade.
