# Cleriston Pereira · Portfolio v2

**[Visitar o portfólio](https://cleristonmp.github.io/portfolio-v2/)** · [English](README.en.md)

Portfólio de desenvolvimento web e Android nativo. As galerias mostram como cada projeto funciona, da tarefa do usuário às decisões de implementação.

## O que explorar

- **[Projetos](https://cleristonmp.github.io/portfolio-v2/#projects)** — consulte o estudo de caso comercial Reports Registry, veja o Audience-Counter em vídeo e explore os fluxos do Web Matrículas e do projeto educacional DS Commerce. As galerias oferecem categorias, miniaturas, ampliação e vídeo sob demanda.
- **Perfil e formação** — competências aplicadas, certificados ampliáveis e currículo em PDF no idioma escolhido.
- **PT-BR e inglês** — a escolha de idioma persiste entre visitas quando o armazenamento local está disponível. A interface oferece navegação por teclado, retorno de foco nos diálogos e suporte a movimento reduzido.
- **Contato** — formulário com validação local e envio pelo Formspree. Também é possível enviar mensagem pelo LinkedIn após fazer login.

## Arquitetura

Aplicação de página única em React e TypeScript, compilada pelo Vite. Usa CSS com [tokens de design](docs/DESIGN_TOKENS.md) e ícones Lucide.

| Diretório                         | Responsabilidade                                                 |
| --------------------------------- | ---------------------------------------------------------------- |
| `src/content`                     | Contratos tipados, projetos, competências e inventário de mídias |
| `src/i18n`                        | Traduções, preferência de idioma e sincronização do documento    |
| `src/sections` e `src/components` | Seções, controles compartilhados, galerias e formulário          |
| `src/styles` e `src/motion`       | Estilos, entradas e comportamento de movimento                   |
| `public/assets`                   | Recursos estáticos locais                                        |
| `tests` e `scripts`               | Testes de comportamento e verificações de conteúdo               |

## Execução local

Use Node.js 22 a partir de 22.16.0 e npm.

```sh
git clone https://github.com/CleristonMP/portfolio-v2.git
cd portfolio-v2
npm ci
npm run dev -- --host 127.0.0.1
```

Abra a URL indicada pelo Vite. Para explorar o site sem envio real, deixe `VITE_FORMSPREE_ENDPOINT` sem definir. Variáveis `VITE_*` entram no código público. Configure o destinatário apenas no Formspree.

## Qualidade

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run verify
```

O Vitest e a Testing Library cobrem os fluxos de interação. O comando `verify` confere o conteúdo, os recursos locais e a correspondência entre os idiomas.

## Build e publicação

| Caminho          | Gerar                   | Visualizar                |
| ---------------- | ----------------------- | ------------------------- |
| `/`              | `npm run build`         | `npm run preview`         |
| `/portfolio-v2/` | `npm run build:subpath` | `npm run preview:subpath` |

O [gerador](.github/workflows/pages-candidate.yml) compila uma revisão específica para o caminho do GitHub Pages. O [publicador manual](.github/workflows/pages-publish-candidate.yml) verifica a origem, a execução e a integridade do artefato pelo SHA-256 antes da publicação.

## Autor

Cleriston Pereira · [GitHub](https://github.com/CleristonMP) · [LinkedIn](https://www.linkedin.com/in/cleriston-pereira-a60a471bb)
