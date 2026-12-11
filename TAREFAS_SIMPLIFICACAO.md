# Tarefas de Simplificacao - v2.0.0

Levantamento feito a partir de `MAPA_ARQUIVOS.txt` e da leitura de todos os arquivos em `src/`.
Cada item lista no maximo 2 arquivos existentes a alterar. "Destino" indica o modulo novo onde o codigo centralizado deve ficar.
Nenhum codigo foi alterado.

---

## Parte 1 - Calculos fisicos, equacoes e constantes duplicadas

### 1. Decomposicao de forca e modulo de vetor
- **Arquivos:** `src/hooks/verlet/useCMparameters.ts`
- **Destino:** `src/engine/vectors.ts`
- **Duplicacao:**
  - Conversao graus -> radianos `(degrees * Math.PI) / 180` repetida nas linhas 13 e 16.
  - `fx = F*cos(theta)` e `fy = F*sin(theta)` montados inline (linhas 12-17).
  - Modulo de vetor calculado de duas formas diferentes: `Math.sqrt(Math.pow(fx,2) + Math.pow(fy,2))` (linha 71) e `Math.hypot(...)` (linhas 76-77).
- **Acao:** criar `degToRad()`, `decompose(magnitude, degrees)` e `magnitude(x, y)` e usar em todos os pontos.

### 2. Calculo do centro de massa misturado com hook React
- **Arquivos:** `src/hooks/verlet/useCMparameters.ts`
- **Destino:** `src/engine/centerOfMass.ts`
- **Duplicacao:** sete `reduce` com a mesma estrutura `Number((acc + valor).toFixed(4))` (linhas 23-73) para massa total, xCm, yCm, aCmX, aCmY, fx e fy.
- **Acao:** extrair funcao pura `computeCenterOfMass(particules)` com um helper `sumBy(lista, fn)`; o hook passa a so ler o contexto e chamar o engine. O objeto de dataset do grafico (linhas 80-98, `label`, `r: 7`, `backgroundColor: "red"`) sai do calculo fisico.

### 3. Passo de integracao Verlet repetido por eixo
- **Arquivos:** `src/hooks/verlet/useVelocityVerlet.ts`
- **Destino:** `src/engine/verlet.ts`
- **Duplicacao:**
  - Equacao de posicao `p + v*dt + a*dt^2` escrita 3 vezes (x, y, r - linhas 35-38).
  - Equacao de velocidade `v + a*dt` escrita 3 vezes (linhas 40-42).
  - Energia cinetica `m*v^2/2` inline (linha 55).
- **Acao:** criar `verletStep({p, v, a}, dt)` e `kineticEnergy(m, v)` em funcao pura `runSimulation(cm, dt, tMax)`; o hook so consome o resultado.
- **Observacao para revisao ao centralizar:** a equacao de posicao nao tem o fator 1/2 (`a*dt^2/2`), a energia cinetica usa apenas `vx` (ignora `vy`) e ha um `console.log` dentro do loop (linha 51).

### 4. Simulacao recalculada por cada consumidor (graficos)
- **Arquivos:** `src/hooks/useProgressChartsData.ts`, `src/hooks/useSecondChartData.ts`
- **Destino:** resultado unico memoizado (`useMemo`) exposto por um hook/contexto de simulacao
- **Duplicacao:** cada um chama `useVelocityVerlet()`, que por sua vez chama `useCMparameters()`; o loop completo de Verlet roda uma vez por consumidor.
- **Acao:** calcular a simulacao uma vez e compartilhar o resultado.

### 5. Simulacao e centro de massa recalculados no relatorio e no painel lateral
- **Arquivos:** `src/hooks/useGeneratePDF.ts`, `src/hooks/useAsideModal.ts`
- **Destino:** mesmo resultado memoizado do item 4
- **Duplicacao:** `useGeneratePDF` chama `useVelocityVerlet()` e `useCMparameters()` (linhas 12-13); `useAsideModal` chama `useCMparameters()` de novo (linha 7). `useFirstChartData` tambem (ver item 6).
- **Acao:** consumir o resultado compartilhado em vez de recalcular.

### 6. Constantes visuais e de simulacao espalhadas
- **Arquivos:** `src/hooks/useFirstChartData.ts`, `src/hooks/PaticulesContext.tsx`
- **Destino:** `src/engine/constants.ts`
- **Duplicacao / numeros magicos:**
  - Cor do CM `"red"` em `useFirstChartData.ts:30` e `useCMparameters.ts:97`; raios `r: 12`, `r: 10` e `r: 7` sem nome.
  - `useFirstChartData.ts:7` chama `useCMparameters()` novamente (mesma duplicacao do item 5).
  - Passo de tempo padrao `0.1` em `PaticulesContext.tsx:37`; limites do slider de precisao (`0.01`, `1`, `0.01`) fixos em `AsideModal/index.tsx:62-64`.
  - Casas decimais `4`, `5` e `3` usadas sem constante (`useCMparameters`, `useVelocityVerlet`, `useAsideModal`).
- **Acao:** criar `DEFAULT_DT`, `DT_MIN`, `DT_MAX`, `DT_STEP`, `PRECISION` etc. e importar.

### 7. Arredondamento numerico repetido
- **Arquivos:** `src/hooks/useAsideModal.ts`, `src/hooks/verlet/useVelocityVerlet.ts`
- **Destino:** `src/utils/format.ts`
- **Duplicacao:** o padrao `Number(valor.toFixed(n))` aparece 5 vezes em `useAsideModal.ts:22-26`, 8 vezes em `useVelocityVerlet.ts` (linhas 33, 44-50, 56) e 7 vezes em `useCMparameters.ts`.
- **Acao:** criar `round(valor, casas)` e substituir todas as ocorrencias.

### 8. Conversao e validacao dos campos de particula
- **Arquivos:** `src/hooks/PaticulesContext.tsx`, `src/hooks/useNewParticuleModalActions.ts`
- **Destino:** `src/utils/particule.ts`
- **Duplicacao:**
  - Mesma checagem de campos vazios (`PaticulesContext.tsx:53-60` e `useNewParticuleModalActions.ts:24-31`).
  - Mesma conversao string -> `Number` dos 5 campos numericos (`PaticulesContext.tsx:61-70` e `useNewParticuleModalActions.ts:32-39`).
  - Montagem do objeto particula a partir de `currentParticule` repetida em `useNewParticuleModalActions.ts:53-62` (e o inverso em `useParticuleTable.ts:31-40`).
- **Acao:** criar `isParticuleFormValid()`, `parseParticuleForm()` e `toParticule()/fromParticule()`.

### 9. Chaves e acesso ao localStorage duplicados
- **Arquivos:** `src/hooks/useActions.ts`, `src/hooks/useParticuleTable.ts`
- **Destino:** `src/utils/storage.ts`
- **Duplicacao:**
  - Chave `"particules"` escrita em `useActions.ts:9` e `:47` e em `useParticuleTable.ts:26`.
  - Chave `"timeSimulation"` em `useActions.ts:17` e `useAsideModal.ts:19`.
  - Padrao `JSON.parse(...) !== null ? JSON.parse(...) : padrao` repetido em `useActions.ts:10-22`.
- **Acao:** criar `STORAGE_KEYS` e helpers `loadJSON(chave, padrao)` / `saveJSON(chave, valor)`.

---

## Parte 2 - Componentes visuais repetidos (unificar em src/components/ui/)

### 10. Moldura de grafico (titulo + container + area responsiva)
- **Arquivos:** `src/components/canvas/FirstChart/index.tsx`, `src/components/canvas/SecondChart/index.tsx`
- **Destino:** `src/components/ui/ChartPanel/`
- **Duplicacao:** estrutura identica `ChartContainer > h1 > i > ChartContent > ResponsiveContent > <Grafico/>` nos dois arquivos.
- **Acao:** componente `<ChartPanel title="...">{children}</ChartPanel>`.

### 11. Cartoes de grafico na tela de Progresso
- **Arquivos:** `src/components/canvas/Progess/index.tsx`, `src/hooks/useProgressChartsData.ts`
- **Destino:** `src/components/ui/ChartCard/` (cartao) e uso de `ChartPanel` do item 10
- **Duplicacao:**
  - Bloco `<Content><h3><i>titulo</i></h3><Grafico/></Content>` repetido 4 vezes (linhas 28-55).
  - Tres datasets de linha com `borderColor: "rgb(75, 192, 192)"` e `tension` montados separadamente (`useProgressChartsData.ts:39-75`).
  - `ChartJS.register(...)` dentro de um hook (`useProgressChartsData.ts:13-22`) e `Chart.register(BarElement)` solto em `FirstChart/index.tsx:13`.
- **Acao:** componente `ChartCard`, lista de configuracao percorrida com `map`, fabrica `lineDataset(label, data)` e registro unico do Chart.js.

### 12. Formulario de particula duplicado (criar x editar)
- **Arquivos:** `src/components/ui/NewParticuleModal/index.tsx`, `src/components/ui/NewParticuleModal/styles.ts`
- **Destino:** `src/components/ui/ParticuleForm/` e `src/components/ui/FormField/`
- **Duplicacao:** os dois ramos do ternario (linhas 44-105 e 106-170) sao o mesmo `Modal` com os mesmos 6 inputs, mudando apenas titulo, texto do botao e handlers. Os 6 `<input>` de cada ramo repetem `type`, `step`, `placeholder`, `value` e `onChange`. (Inconsistencia: o campo de graus no modo edicao nao tem `type="number"`, linha 83.)
- **Acao:** um unico `ParticuleForm` recebendo `mode`, valores e handlers; inputs gerados a partir de um array de campos.

### 13. Exibicao de grandeza fisica com unidade
- **Arquivos:** `src/components/ui/AsideModal/index.tsx`, `src/components/ui/ParticuleTable/index.tsx`
- **Destino:** `src/components/ui/PhysicalValue/`
- **Duplicacao:** o padrao `<i>simbolo: {valor} unidade</i>` aparece 5 vezes em `AsideModal/index.tsx:76-93` e 4 vezes em `ParticuleTable/index.tsx:46-59`.
- **Acao:** componente `<PhysicalValue symbol="x" value={...} unit="m" />`.

### 14. Botao de icone (fechar / menu)
- **Arquivos:** `src/components/ui/AsideModal/styles.ts`, `src/components/ui/Dasboard/styles.ts`
- **Destino:** `src/components/ui/IconButton/`
- **Duplicacao:** botao transparente com icone 1.5rem, cor `var(--yellow)` e hover `darken(0.1, "#EBA417")` em `AsideModal/styles.ts:26-50` e `Dasboard/styles.ts:16-40` (o mesmo hover aparece tambem em `NewParticuleModal/styles.ts:55`).
- **Acao:** um `IconButton` com variantes (`ghost`, `outlined`); cores lidas dos tokens em `src/styles/` em vez de hex fixo.

### 15. Acoes com icone em tabela e cabecalho
- **Arquivos:** `src/components/ui/ParticuleTable/index.tsx`, `src/components/ui/Header/index.tsx`
- **Destino:** `IconButton` do item 14
- **Duplicacao:**
  - Botoes editar/remover com a mesma estrutura (`ParticuleTable/index.tsx:24-39`).
  - Tres `NavLink` com a mesma funcao `className` (`Header/index.tsx:26-43`).
  - Icones clicaveis sem `<button>` (`Header/index.tsx:46-47`).
- **Acao:** usar `IconButton` e gerar os `NavLink` a partir de um array de rotas.

### 16. Estilos de overlay de modal duplicados
- **Arquivos:** `src/styles/global.ts`, `src/components/ui/Header/styles.ts`
- **Destino:** classe/componente base de modal em `src/components/ui/Modal/` e tokens em `src/styles/`
- **Duplicacao:**
  - `.react-modal-overlay` e `.react-modal-overlay-aside` (`global.ts:79-101` e `123-142`) tem as mesmas regras, so muda `justify-content`.
  - Bloco `&.active::after` e `&:hover::after` identicos em `Header/styles.ts:74-98`.
  - Cor `#008b8b` fixa em `Header/styles.ts:5` e `AsideModal/styles.ts:66`, embora exista `var(--blue-dark)`.
- **Acao:** um overlay base com modificador de alinhamento; unificar o seletor `&.active::after, &:hover::after`; trocar hex fixo por token.

---

## Parte 3 - Arquivos acima de 250 linhas

### 17. ChartsConfig.ts (305 linhas)
- **Arquivos:** `src/components/canvas/ChartsConfig.ts`
- **Destino:** `src/components/canvas/chartTheme.ts` (eixos/cores) + `src/components/canvas/ChartsConfig.ts` (somente as opcoes de cada grafico)
- **Motivo:** os 6 objetos de opcoes repetem o mesmo bloco de eixo (`ticks`, `grid`, `title`) 12 vezes, mudando apenas o texto do titulo. Ha tambem duas formas de ligar o tooltip (`tooltipEnable` x `tooltip: { enabled: true }`).
- **Acao:** criar `buildAxis(titulo)` e `createChartOptions({ xTitle, yTitle, legend })` em `chartTheme.ts`; o arquivo de configuracao deve ficar com menos de 80 linhas.

> Proximos do limite (nao ultrapassam 250 linhas, sem divisao obrigatoria): `src/hooks/useGeneratePDF.ts` (244, com 9 celulas de cabecalho identicas nas linhas 138-229), `src/components/ui/AsideModal/styles.ts` (240) e `src/styles/global.ts` (231). Os itens 14 e 16 ja reduzem os dois ultimos.
