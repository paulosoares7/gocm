<p align="center">
  <a href="https://cmgo.netlify.app/">
    <img alt="GoCM" src="./src/assets/GO.svg" width="320" />
  </a>
</p>
<h1 align="center">
  Go CM
</h1>
<p align="center">

<p align="center">
  <strong>
    Venha conhecer mais sobre o Centro de Massa! 👨🏽‍🔬
  </strong>
</p>

<p align="center">
  Go CM é uma ferramenta que auxilia na abordagem física do centro de massa em um sistema de partículas. 
</p>

 <p align="center">
  <img alt="GitHub language count" src="https://img.shields.io/github/languages/count/paulosoares7/gocm?color=%232304D361">
  <img alt="Repository size" src="https://img.shields.io/github/repo-size/paulosoares7/gocm">
  <a href="https://twitter.com/PauloRougdries/">
     <img alt="Siga no Twitter" src="https://img.shields.io/twitter/url?label=%40PauloRougdries&style=social&url=https%3A%2F%2Ftwitter.com%2FPauloRougdries">
  </a>
   <a href="https://github.com/paulosoares7/gocm/commits/main">
      <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/paulosoares7/gocm?color=%23E6000F">
   </a>
   <img alt="License" src="https://img.shields.io/badge/license-MIT-brightgreen">
    <a href="https://github.com/paulosoares7/gocm/stargazers">
      <img alt="Stargazers" src="https://img.shields.io/github/stars/paulosoares7/gocm?style=social">
    </a>   
</p>

<h4 align="center"> 
	 🚧 Go CM v2.0.0 — PWA instalável e offline 🚧
</h4>

<h2 align="center">
 <a href="#-sobre-o-projeto">Sobre</a> •
 <a href="#-funcionalidades">Funcionalidades</a> •
 <a href="#-layout">Layout</a> • 
 <a href="#-como-executar">Como executar</a> • 
 <a href="#-tecnologias">Tecnologias</a> • 
 <a href="#-autor">Autor</a> • 
 <a href="#-licença">Licença</a>
</h2>

## 💻 Sobre o projeto

🔴 Go CM - É uma ferramenta computacional de cunho educacional 👨🏽‍🏫 ou científico 📈. Foi desenvolvido com o objetivo de descrever o movimento do Centro de Massa, tornando-se mais uma opção para 
auxiliar a abordagem desta temática em um sistema de partículas de forma dinâmica, possibilitando ao usuário fazer observações, manipulações e discussões dos respectivos dados do sistema criado.🚀👨🏾‍🚀 
<p>
  Esta ferramenta é oriunda do trabalho de conclusão de curso do acadêmico Paulo Soares (Autor), do curso de licenciatura em Física do Instituto Federal do Amazonas - 
  Campus Manaus Centro. Este recurso foi desenvolvido com carinho em prol ao ensino de Física, pois acreditamos no ideal de que a 
  educação abre novos caminhos para o desenvolvimento pessoal do estudante.
</p>
 
 ## ✨ Funcionalidades

  - **📋 Adicionar, editar e excluir partículas** (painel lateral no desktop e bottom sheet no mobile)
  - **📃 Emitir relatório em PDF** (gerado no navegador, também offline)
  - **📈 Gráfico para posicionar o Centro de Massa**, com vetores de força, resultante e aceleração e escala isométrica
  - **🎬 Cena animada** em Canvas 2D com Play/Pause/Passo/Reset e cursor de tempo sincronizado com os gráficos
  - **👻 Trajetória fantasma** para comparar simulações e **polígono de forças** (soma vetorial)
  - **📉 Gráfico do movimento do Centro de Massa**
  - **📊 Progresso no tempo**: posição, velocidade, aceleração, energia cinética, momento linear e impulso, com reta tangente e área sob a curva
  - **🌀 Espaço de fase** (v × x) e **⚡ Trabalho × Energia cinética**
  - **🌗 Tema claro/escuro** e zoom por pinça nos gráficos
  - **📲 PWA**: instalável, funciona offline e avisa quando há nova versão

 ## 🎨 Layout

O layout da aplicação para web:

### 🖥 Web

<p align="center" style="display: flex; align-items: flex-start; justify-content: space-between;">
  <img alt="Home" title="#Go-CM" src="https://user-images.githubusercontent.com/86863196/200153671-510baf04-4a44-4cff-a2b4-ce35ab3375fb.png" width="400px">
  <img alt="Adicionar Partícula" title="#Go-CM" src="https://user-images.githubusercontent.com/86863196/200153863-197380b1-b2f1-46c3-8002-bdbc66cd911d.png" width="400px">
</p>

### 📱 Mobile

<p align="center" style="display: flex; align-items: flex-start; justify-content: space-between;"> 
  <img alt="Menu" title="#Go-CM" src="https://user-images.githubusercontent.com/86863196/200154767-aa81053f-0439-418c-99e2-79e44fda4ed4.jpg" height="400px"> 
  <img alt="Adicionar Partícula" title="#Go-CM" src="https://user-images.githubusercontent.com/86863196/200154783-ca6bff00-03ee-4db1-8764-453a094efd1a.jpg"  height="400px"> 
  <img alt="Adicionar Partícula" title="#Go-CM" src="https://user-images.githubusercontent.com/86863196/200154811-8bd477dd-35d3-4f7b-b200-aeb766804f42.jpg"  height="400px"> 
</p>

## 🚀 Como executar

### Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:
[Git](https://git-scm.com), [Node.js](https://nodejs.org/en/) 20.19+ ou 22.12+ (exigido pelo Vite 8) e [Yarn](https://classic.yarnpkg.com/). 
Além disto é bom ter um editor para trabalhar com o código como [VSCode](https://code.visualstudio.com/)
```bash
# Clone este repositório
$ git clone git@github.com:paulosoares7/gocm.git

# Acesse a pasta do projeto no seu terminal/cmd
$ cd gocm

# Instale as dependências
$ yarn

# Execute a aplicação em modo de desenvolvimento (Vite)
$ yarn dev

# A aplicação será aberta na porta 3000 - acesse http://localhost:3000
```

Outros scripts:

| Comando | Descrição |
|---|---|
| `yarn build` | Gera a versão de produção em `build/` (com service worker e manifesto PWA) |
| `yarn preview` | Serve o build localmente em http://localhost:4173 (permite testar a instalação e o modo offline) |
| `yarn test` | Executa os testes do motor físico com Vitest |
| `yarn typecheck` | Verifica os tipos com o TypeScript |

> Variáveis de ambiente devem usar o prefixo `VITE_` e ser lidas com `import.meta.env.VITE_*`.
## 🛠 Tecnologias

As seguintes ferramentas foram usadas na construção do projeto

#### **Website**  ([React](https://react.dev/)  +  [TypeScript](https://www.typescriptlang.org/))

-   **[Vite](https://vite.dev)** (build e servidor de desenvolvimento)
-   **[Vite PWA](https://vite-pwa-org.netlify.app)** (manifesto, service worker e precache offline)
-   **[Vitest](https://vitest.dev)** (testes)
-   **[Styled Components](https://styled-components.com)**
-   **[Lucide](https://lucide.dev)** (ícones)
-   **[PDFMake](http://pdfmake.org)** (carregado sob demanda)
-   **[React Router](https://reactrouter.com)**
-   **[Chart.js 4](https://www.chartjs.org)** + **[chartjs-plugin-zoom](https://www.chartjs.org/chartjs-plugin-zoom/)**
-   **[Polished](https://polished.js.org)**

> Veja o arquivo  [package.json](https://github.com/paulosoares7/gocm/blob/main/package.json)

## 🦸 Autor

 <img style="border-radius: 50%;" src="https://avatars.githubusercontent.com/u/86863196?v=4" width="100px;" alt=""/>
 <br />
 <sub><b>Paulo Soares</b></sub>
 <br />

[![Twitter Badge](https://img.shields.io/badge/-@PauloRougdries-1ca0f1?style=flat-square&labelColor=1ca0f1&logo=twitter&logoColor=white&link=https://twitter.com/PauloRougdries)](https://twitter.com/PauloRougdries) [![Linkedin Badge](https://img.shields.io/badge/-Paulo-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/paulosoares7/)](https://www.linkedin.com/in/paulosoares7/) 
[![Outlook Badge](https://img.shields.io/badge/-paulosoaresrodrigues@outlook.com-0078D4?style=flat-square&logo=Microsoft-Outlook&logoColor=white&link=mailto:tgmarinho@gmail.com)](mailto:paulosoaresrodrigues@outlook.com)

## 📝 Licença

Este projeto está sob a licença [MIT](./LICENSE).

Feito com ❤️ por Paulo Soares 👋🏽 [Entre em contato!](https://www.linkedin.com/in/paulosoares7)

---

## Mostre seu apoio

Dê um ⭐ se este projeto o ajudou!
