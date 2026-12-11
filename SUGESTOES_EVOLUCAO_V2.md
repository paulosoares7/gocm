# Sugestões de Evolução — Simulador v2.0.0

> Documento de análise (sem alterações de código). Base: `package.json`, `CLAUDE.md`, `MAPA_ARQUIVOS.txt` e os arquivos de `src/engine/`, `src/components/canvas/` e `src/components/ui/` na branch `release/v2.0.0`.

## Diagnóstico rápido do estado atual

| Área | Situação encontrada |
|---|---|
| Build | Create React App (`react-scripts 5.0.0`), React 18, TypeScript 4.4, `styled-components` 5 |
| Gráficos | `chart.js ^3.7.1` + `react-chartjs-2 ^4` (Canvas 2D). `FirstChart` = `Bubble`, `SecondChart` = `Scatter`, `Progress` = 1 `Bar` + 3 `Line` |
| Ícones | `react-icons ^4.4` misturando 4 famílias: `ai` (Ant Design), `bi` (BoxIcons), `fi` (Feather), `gi` (Game Icons) |
| Engine | `computeCenterOfMass` (CM, forças, aceleração), `runSimulation` (Velocity Verlet com aceleração constante), `kineticEnergy`, `decompose` |
| Simulação | Calculada de uma vez (não há loop de animação nem botões de reprodução) |
| Lista de partículas | Dentro do `AsideModal` (react-modal), aberto pelo `MenuButton` (hambúrguer `GiHamburgerMenu`) no `Dashboard`, longe dos botões de ação do `Header` |

**Pontos de atenção encontrados na leitura** (úteis antes de evoluir):

- `chartTheme.ts` usa a chave `border` nos eixos, que é sintaxe do **Chart.js v4**; na v3 instalada ela é ignorada (a cor da linha do eixo fica no padrão). Ou se atualiza para v4, ou se usa `grid.borderColor`.
- `verlet.ts` calcula a energia cinética só com `vx` (já marcado com `REVISAR`). Os gráficos de energia sugeridos abaixo dependem de corrigir para `v² = vx² + vy²`.
- `runSimulation` inicia `r` com `aCmR` (módulo da aceleração), não com o módulo da posição do CM — afeta o gráfico "Posição x tempo".
- `NewParticuleModal` tem dois formulários quase idênticos (criar/editar), e o campo de graus na edição não tem `type="number"`. Viola a regra de "eliminar duplicados".
- `MenuButton` é posicionado com números mágicos (`top: -330px`, `-463px`), e `ChartCard` tem larguras fixas (`33rem`, `45rem`, `25rem`) — origem dos principais problemas de responsividade.

---

## 1. Biblioteca de Ícones Moderna

**Situação atual:** quatro estilos visuais diferentes convivem (traço fino do Feather no tema, preenchido do Ant Design em "Nova partícula"/"PDF", BoxIcons na tabela, Game Icons no menu). Isso quebra a consistência da paleta Scientific Slate, que pede traços finos e uniformes.

**Recomendação: `lucide-react`**

| Critério | lucide-react | @phosphor-icons/react | react-icons (atual) |
|---|---|---|---|
| Consistência | 1 família, traço 2px ajustável (`strokeWidth`) | 1 família, 6 pesos | Mistura de famílias |
| Tree-shaking | Ótimo (ESM, 1 componente por ícone) | Ótimo | Bom, mas importa por família |
| Tamanho por ícone | ~0,3–0,6 kB gz | ~0,5–1 kB gz | variável |
| Herda `currentColor` | Sim (funciona com `IconButton`) | Sim | Sim |
| Compatível com CRA/React 18 | Sim | Sim | Sim |

O Lucide é descendente do Feather (já usado no `ThemeToggle`), então a troca preserva o visual que já existe. O Phosphor é a alternativa se for desejado o peso `duotone` para estados ativos.

**Mapeamento proposto:**

| Ação | Atual | Lucide |
|---|---|---|
| Relatório PDF | `AiFillFilePdf` | `FileText` (ou `FileDown`) |
| Adicionar partícula | `AiFillPlusCircle` | `CirclePlus` |
| Lista de partículas | `GiHamburgerMenu` | `ListTree` ou `PanelRightOpen` |
| Editar / Remover | `BiEditAlt` / `BiTrashAlt` | `Pencil` / `Trash2` |
| Fechar | `AiOutlineClose` | `X` |
| Tempo de simulação | `AiOutlineFieldTime` | `Timer` |
| Rotas (CM, movimento, progresso) | `AiOutline*Chart` | `ScatterChart`, `Spline`, `ChartColumn` |
| Tema | `FiSun/FiMoon/FiMonitor` | `Sun`, `Moon`, `Monitor` |
| Reprodução (futuro, ver item 3) | — | `Play`, `Pause`, `RotateCcw`, `StepForward` |

**Implementação:** criar `src/components/ui/Icon/index.ts` reexportando os ícones usados com nomes semânticos (`IconReport`, `IconAddParticle`…), para trocar a biblioteca num único ponto. Remover `react-icons` ao final. Padronizar `size={20}` e `strokeWidth={1.75}` via o `IconButton`.

---

## 2. Novas Tecnologias para Gráficos

**Situação atual:** Chart.js 3 em Canvas 2D. Funciona bem para os volumes atuais (poucas centenas de pontos), mas: não é feito para animação quadro a quadro (cada `update()` refaz layout, escalas e legenda), não desenha vetores/setas nativamente e a versão 3 já está defasada.

| Critério | **A. Chart.js 4 + plugins** (evolução) | **B. uPlot** | **C. Canvas 2D próprio / PixiJS** (cena física) |
|---|---|---|---|
| Uso ideal | Gráficos analíticos (energia, v×t, a×t) | Séries temporais longas em tempo real | Cena da simulação (partículas, vetores, trilhas) |
| Desempenho a 60 FPS | Médio — ok até ~2 mil pontos com `animation:false`, `parsing:false`, `decimation` | Muito alto — 100 mil+ pontos, atualização incremental | Muito alto — controle total do `requestAnimationFrame`; PixiJS usa WebGL |
| Integração | Trivial (já instalado; mantém `chartTheme.ts`) | Média — wrapper React simples (`uplot-react`) e opções próprias | Média/alta — componente com `useRef` + loop; Pixi via `@pixi/react` |
| Tamanho (gz) | ~65 kB (já pago) | ~15 kB | Canvas próprio: 0 kB; PixiJS: ~100 kB+ |
| Tema escuro | Bom, via tokens já existentes | Bom (estilo por série/eixo, CSS) | Total — cores vindas direto de `chartTokens` |
| Vetores/setas | Via plugin customizado (`afterDatasetsDraw`) | Via hook `draw` | Nativo |

**Recomendação:**

1. **Curto prazo:** atualizar para **Chart.js 4 + react-chartjs-2 5** (corrige a chave `border` já usada), com `chartjs-plugin-annotation` (retas tangentes, áreas, marcadores) e `chartjs-plugin-zoom` (pinça/zoom no mobile).
2. **Cena principal:** criar `src/components/canvas/SimulationScene/` em **Canvas 2D puro** com loop em `requestAnimationFrame` (hook em `src/hooks/useAnimationFrame.ts`), interpolando entre os passos do Verlet — é o caminho mais leve para 60 FPS, setas de vetor e trilha do CM.
3. **Opcional:** **uPlot** apenas se as séries passarem de ~10 mil pontos (dt pequeno + tempo longo). PixiJS só se houver muitas partículas animadas simultâneas (centenas).

---

## 3. Novos Gráficos e Visualizações Físicas

Todos usam dados já calculados (`computeCenterOfMass`, `runSimulation`) ou deriváveis com poucas linhas no `engine/`.

| # | Visualização | Dados de origem | Valor didático |
|---|---|---|---|
| 3.1 | **Diagrama de espaço de fase** (v × x e vy × y) | `x`, `vx`, `y`, `vy` (já calculados no loop; hoje só `newData` e `velocityV` são retornados) | Mostra que aceleração constante gera parábola no espaço de fase |
| 3.2 | **Conservação de energia / Teorema Trabalho‑Energia** — linhas de Ec(t) e W(t) = F·Δr sobrepostas | `kineticEnergy` (corrigida com vx²+vy²), `fx`, `fy`, deslocamento | Visualiza W = ΔEc (sistema sem energia potencial) |
| 3.3 | **Distribuição de energia por eixo** — área empilhada Ec,x e Ec,y | `vx`, `vy`, `mr` | Mostra como a direção da força reparte a energia |
| 3.4 | **Reta tangente interativa** em x(t) e v(t) — ao passar o cursor, desenha a tangente e mostra a inclinação (= v ou a) | séries do `Progress` + plugin annotation | Liga derivada a grandeza física |
| 3.5 | **Área sob a curva** em v(t) e a(t) — preenchimento entre t₁ e t₂ selecionados, com o valor numérico (Δx ou Δv) | integração trapezoidal em `src/engine/integrals.ts` | Liga integral a deslocamento/variação de velocidade |
| 3.6 | **Trajetória fantasma** — guardar a simulação atual como "referência" e sobrepor a trajetória de uma nova configuração em `#818CF8` tracejado | `newData` salvo em `utils/storage.ts` | Comparação antes/depois ao mudar massa, força ou ângulo |
| 3.7 | **Linha do tempo com reprodução** (Play/Pause/Passo/Reset + slider de tempo) sincronizando a cena e um cursor vertical em todos os gráficos de `Progress` | índice `i` da `tableData` | Conecta a animação aos gráficos |
| 3.8 | **Polígono de forças** (soma vetorial cabeça‑cauda) em mini‑painel | `decompose(force, degrees)` por partícula | Mostra visualmente como surge a resultante |
| 3.9 | **Gráfico de momento linear** p(t) = M·v | `mr`, `velocityV` | Introduz impulso: Δp = F·Δt |

**Pré-requisito no engine:** `runSimulation` passar a retornar `vx`, `vy`, `x`, `y` em arrays separados e a energia corrigida; criar `src/engine/derived.ts` (trabalho, momento, integrais e derivadas numéricas), mantendo os componentes sem cálculo.

---

## 4. Controles de Vetores Físicos no Primeiro Gráfico

**Onde:** `FirstChart` ("Posição do CM"), que já mostra partículas e o CM. Os controles entram no **cabeçalho do `ChartPanel`** (componente existente), que ganha uma prop opcional `actions?: ReactNode` renderizada à direita do título. Sem novo painel flutuante sobre o gráfico.

**Controles (grupo de chips/interruptores, `role="group"`, `aria-pressed`):**

| Chip | Desenha | Cor (CLAUDE.md) | Origem do dado |
|---|---|---|---|
| **Forças** | Uma seta por partícula, partindo de (x, y) | `#F43F5E` a 60% de opacidade (ou a cor da partícula com ponta vermelha) | `decompose(force, degrees)` de cada partícula |
| **Resultante** | Uma seta no CM | `#F43F5E` sólido, traço mais grosso | `fx`, `fy` de `computeCenterOfMass` |
| **Aceleração** | Uma seta no CM | `#F59E0B` | `aCmX`, `aCmY` |
| *(futuro)* **Velocidade** | Seta no CM durante a reprodução | `#10B981` | `vx[i]`, `vy[i]` |

**Arquitetura:**

- `src/hooks/useVectorVisibility.ts` — estado `{ forces, resultant, acceleration }`, persistido via `utils/storage.ts`.
- `src/components/ui/VectorToggles/` — chips com o ponto de cor semântica + rótulo; estados hover/active conforme o CLAUDE.md (`transition-all 200ms ease-out`, `scale(0.98)`).
- `src/components/canvas/plugins/vectorArrows.ts` — plugin Chart.js (`afterDatasetsDraw`) que converte coordenadas físicas em pixels com `scales.x.getPixelForValue` e desenha seta (linha + ponta triangular). Como usa as escalas do gráfico, a proporção física é preservada em qualquer tamanho.
- Escala das setas: comprimento normalizado pelo maior módulo visível (ex.: 25% da largura do eixo), com rótulo do módulo real (`F = 12,5 N`) junto à ponta para não enganar o aluno.
- Legenda: incluir as setas na legenda do gráfico apenas quando visíveis.

**Atalho:** os mesmos toggles podem aparecer compactos no `AsideModal`, na seção "Parâmetros do CM", lendo o mesmo hook (sem duplicar estado).

---

## 5. Reformulação de Menus, Barra de Ações e Painel de Partículas

**Mapeamento atual:**

```
Header:   [Logo] [nav: CM | Movimento | Progresso]        [Tema claro/escuro/sistema] [+ Partícula] [PDF]
Dashboard:[≡ MenuButton (top:-330px)]  → abre AsideModal (parâmetros do CM + dt + info + ParticuleTable)
```

Problemas: o botão da lista fica no conteúdo, longe das ações relacionadas; posicionamento com números mágicos; o `AsideModal` mistura configuração (tempo, dt), leitura (info do CM) e lista de partículas; o seletor de tema com rótulos ocupa espaço nobre.

**Proposta:**

```
Header: [Logo GO-CM]  [nav segmentada: CM · Movimento · Progresso]   [Lista ▸] [+ Partícula] [Relatório] | [Tema ◐]
```

- **Grupo de ações de partículas** à direita, nesta ordem: **Lista de partículas** (`ListTree`, com badge da quantidade), **Adicionar** (`CirclePlus`, variante destacada em `#38BDF8`), **Relatório** (`FileText`). Os três usam `IconButton variant="outlined"` com `title`/`aria-label` e tooltip.
- **Tema** reduzido a um único botão de ciclo (ícone + menu suspenso), separado por um divisor visual.
- Remover o `MenuButton` do `Dashboard`.
- Abaixo do header, nas telas de simulação: **barra de reprodução** (Play/Pause/Passo/Reset + tempo atual + controle de dt), substituindo o slider "Precisão" hoje escondido no modal.

**Formato da lista de partículas — painel lateral retrátil (drawer) à direita:**

- Desktop (≥1280px): drawer **não modal**, 360px, que **empurra** a área do gráfico (o canvas redimensiona, sem sobreposição) — o experimento fica visível o tempo todo enquanto se edita.
- Tablet (768–1279px): drawer sobreposto de 320px com fundo semitransparente leve e `backdrop-blur`.
- Mobile (<768px): **bottom sheet** com alturas 40% / 90%, arrastável.
- Conteúdo em abas: **Partículas** (cartões com cor, x, y, m, F, θ, editar/remover, e botão "Adicionar" no rodapé) e **Centro de massa** (info + tempo de simulação).
- Edição **inline** no cartão (ou o formulário reaproveitado dentro do drawer), eliminando a duplicação do `NewParticuleModal`.
- Modal centralizado fica reservado para confirmações (ex.: remover partícula) — não para a lista, porque cobriria o gráfico que o aluno está observando.
- Animação de entrada: `translateX` + fade, 200ms ease-out; foco preso no drawer apenas no modo sobreposto; `Esc` fecha.

---

## 6. Responsividade Completa (Desktop, Tablet e Mobile)

**Pontos de quebra atuais:**

| Local | Problema |
|---|---|
| `Dashboard/styles.ts` | `max-height: 768px` e `100vh` → corte em monitores altos e salto da barra de endereço no mobile |
| `MenuButton` | `top: -330px / -463px` → botão desalinhado em qualquer altura fora do previsto |
| `ChartCard/styles.ts` | Larguras fixas `33rem`, `45rem`, `25rem` → rolagem horizontal em 360–414px e em tablets |
| `Progress/styles.ts` | Só um breakpoint (860px) |
| `AsideModal/styles.ts` | Breakpoints 768px e 375px com alturas fixas; 376–767px fica sem ajuste |
| `ContentArticle` | Breakpoint isolado em 414px |
| Gráficos | `maintainAspectRatio: false` sem proporção controlada → escala x e y diferentes; um círculo de raio 1 m vira elipse |

**Proposta:**

1. **Breakpoints únicos** em `src/styles/breakpoints.ts`: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, usados por um helper `media.md\`...\``; eliminar os valores avulsos (360/375/414/860).
2. **Layout:** CSS Grid na página — `header / toolbar / main (+ drawer)`; `height: 100dvh` (com fallback `100vh`), sem `max-height`.
3. **Progresso:** `grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr))` e `aspect-ratio: 16/10` nos `ChartCard`, removendo larguras fixas.
4. **Canvas sem distorção:** `ResizeObserver` no container + escala isométrica (mesmo metro/pixel em x e y) no `FirstChart`, `SecondChart` e na futura cena — calcular os limites dos eixos a partir do maior intervalo. Considerar `devicePixelRatio` para nitidez.
5. **Toque:** alvos ≥ 44×44px, `touch-action: none` no canvas, zoom por pinça (`chartjs-plugin-zoom`), tooltip por toque em vez de hover, inputs com `inputmode="decimal"`.
6. **Mobile:** header com logo + ações principais; navegação entre gráficos vira **barra inferior** com 3 abas; barra de reprodução fixa acima dela; lista em bottom sheet.
7. **Tablet em paisagem:** gráfico principal + drawer lado a lado.

---

## 7. Transformação em PWA

**Atenção:** o projeto usa **Create React App**, não Vite. Há dois caminhos:

**Caminho A — migrar para Vite (recomendado)**, pois o CRA está descontinuado e o Vite reduz muito o tempo de build/HMR:

```bash
npm rm react-scripts
npm i -D vite @vitejs/plugin-react vite-plugin-pwa vite-plugin-svgr
```

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",           // mostra aviso "Nova versão disponível"
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "GO-CM — Simulador de Centro de Massa",
        short_name: "GO-CM",
        description: "Simulador de centro de massa e dinâmica de partículas",
        lang: "pt-BR",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "any",
        background_color: "#0B1120",
        theme_color: "#0B1120",
        icons: [
          { src: "pwa-192.png", sizes: "192x192", type: "image/png" },
          { src: "pwa-512.png", sizes: "512x512", type: "image/png" },
          { src: "pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        navigateFallback: "/index.html",   // necessário por causa do react-router
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === "font",
            handler: "CacheFirst",
            options: { cacheName: "fonts", expiration: { maxEntries: 20, maxAgeSeconds: 31536000 } },
          },
        ],
      },
    }),
  ],
});
```

Ajustes da migração: mover `public/index.html` para a raiz com `<script type="module" src="/src/index.tsx">`, trocar `process.env.REACT_APP_*` por `import.meta.env.VITE_*`, configurar `vitest` no lugar do `react-scripts test`, e atualizar `scripts` (`dev`, `build`, `preview`).

**Caminho B — manter o CRA:** usar o service worker do template `cra-template-pwa-typescript` (Workbox `InjectManifest`): adicionar `src/service-worker.ts` e `src/serviceWorkerRegistration.ts`, chamar `register()` em `index.tsx` e criar `public/manifest.webmanifest` com o mesmo conteúdo acima.

**Comum aos dois:**

- **Ícones:** 192, 512, 512 *maskable* (área segura de 80%, fundo `#0B1120` com o logo GO em `#38BDF8`), `apple-touch-icon` 180×180, favicon SVG. Gerar com `@vite-pwa/assets-generator` a partir de `GO.svg`.
- **Meta tags:** `<meta name="theme-color" content="#0B1120">`, `apple-mobile-web-app-capable`, `viewport-fit=cover` (áreas seguras do iPhone via `env(safe-area-inset-*)`).
- **Estratégia de cache:** *precache* de todo o shell (JS/CSS/HTML/ícones) — a simulação roda 100% no cliente, logo funciona offline por completo; `CacheFirst` para fontes; não há API para `NetworkFirst`.
- **Dados:** partículas já ficam em `localStorage` (`utils/storage.ts`); considerar migrar para IndexedDB (`idb-keyval`) se forem salvas várias simulações/trajetórias fantasma.
- **pdfmake offline:** as fontes VFS (`vfs_fonts`) são grandes (~800 kB) — carregá-las com `import()` dinâmico só ao gerar o relatório e incluí-las no precache.
- **Atualização:** componente `UpdatePrompt` (toast) usando `useRegisterSW` de `virtual:pwa-register/react`.
- **Validação:** Lighthouse (categoria PWA) e teste no modo avião.

---

## 8. Plano de Implementação Priorizado

Ordenado por impacto didático (maior primeiro) e esforço técnico. Cada item é independente o bastante para uma sessão.

| # | Item | Seção | Impacto didático | Esforço |
|---|---|---|---|---|
| 1 | Corrigir energia cinética (vx²+vy²) e valor inicial de `r` no `runSimulation`; expor `x`, `y`, `vx`, `vy` | 3 | Alto | Baixo |
| 2 | Controles de vetores (forças, resultante, aceleração) no `FirstChart` via `ChartPanel` + plugin de setas | 4 | Alto | Médio |
| 3 | Padronizar ícones com `lucide-react` + módulo `Icon` central; remover `react-icons` | 1 | Baixo | Baixo |
| 4 | Reorganizar o Header: Lista + Adicionar + Relatório agrupados; remover `MenuButton` | 5 | Médio | Baixo |
| 5 | Unificar formulário criar/editar do `NewParticuleModal` (remover duplicação) | 5 | Baixo | Baixo |
| 6 | Atualizar para Chart.js 4 / react-chartjs-2 5 (corrige chave `border`) + plugins annotation e zoom | 2 | Médio | Baixo |
| 7 | Escala isométrica e `ResizeObserver` nos gráficos x–y (sem distorção física) | 6 | Alto | Médio |
| 8 | Gráfico de espaço de fase (v × x) | 3 | Alto | Baixo |
| 9 | Gráfico de Trabalho × Energia cinética (conservação) e distribuição de energia por eixo | 3 | Alto | Baixo |
| 10 | Reta tangente interativa e área sob a curva em x(t), v(t), a(t) | 3 | Alto | Médio |
| 11 | Drawer lateral retrátil para partículas (desktop/tablet) e bottom sheet (mobile) | 5, 6 | Médio | Médio |
| 12 | Breakpoints centralizados, grid responsivo, `100dvh`, remoção de larguras fixas | 6 | Médio | Médio |
| 13 | Cena animada em Canvas 2D com `requestAnimationFrame` + barra de reprodução (Play/Pause/Passo/Reset) | 2, 3 | Alto | Alto |
| 14 | Cursor de tempo sincronizado entre cena e gráficos de Progresso | 3 | Alto | Médio |
| 15 | Trajetória fantasma (salvar referência e sobrepor) | 3 | Alto | Médio |
| 16 | Polígono de forças (soma vetorial cabeça-cauda) | 3 | Médio | Médio |
| 17 | Gráfico de momento linear e impulso | 3 | Médio | Baixo |
| 18 | Adaptação ao toque: alvos de 44px, zoom por pinça, navegação inferior no mobile | 6 | Médio | Médio |
| 19 | Migração CRA → Vite (+ Vitest) | 7 | Baixo | Alto |
| 20 | PWA: manifest, ícones maskable, service worker, precache, `UpdatePrompt`, pdfmake sob demanda | 7 | Médio | Médio |
| 21 | (Opcional) uPlot para séries longas ou PixiJS para muitas partículas | 2 | Baixo | Alto |

**Sequência sugerida:** 1 → 3 → 4 → 5 → 6 (base limpa) · 2 → 7 → 8 → 9 → 10 (ganho didático rápido) · 11 → 12 → 18 (layout) · 13 → 14 → 15 → 16 → 17 (animação e comparação) · 19 → 20 (instalável/offline) · 21 se necessário.
