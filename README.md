# Microbioma e Sistema Imunitário — Plataforma Académica Interativa

Website académico científico sobre interações microbiota–sistema imunitário, construído com TanStack Start e Netlify.

## Sobre o projeto

Recurso educacional de alto nível dirigido a estudantes de medicina, ciências biomédicas e docentes universitários. Apresenta uma análise científica rigorosa e crítica da relação entre microbioma e imunidade, com interatividade educacional integrada.

## Funcionalidades

- **Diagrama molecular interativo** — visualização clicável da via Microbiota → PRRs → NF-κB → citocinas → diferenciação T, com painel de explicação científica detalhada por nó
- **Explorador de composição microbiana** — comparação interativa entre microbiota saudável e disbiose, com barras animadas e detalhes por filo bacteriano
- **Quiz académico** — 5 perguntas de escolha múltipla com explicação científica após cada resposta e feedback de desempenho
- **Secção de pensamento crítico** — avaliação de afirmações científicas com análise fundamentada (correlação vs. causalidade)
- **Tooltips científicos** — 12 termos-chave com definições académicas ao hover
- **Animações por scroll** — secções com fade-in suave ao entrar em viewport
- **Navegação sticky** com scroll suave para cada secção

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Estilo | Tailwind CSS 4 |
| Idioma | TypeScript 5.7 (strict mode) |
| Deploy | Netlify |

## Como executar localmente

```bash
npm install
npm run dev
```

O servidor de desenvolvimento fica disponível em `http://localhost:3000`.

Para usar o Netlify CLI (emulação completa):

```bash
netlify dev
```

Disponível em `http://localhost:8888`.

## Build de produção

```bash
npm run build
```

## Estrutura do conteúdo

O website cobre as seguintes secções académicas:

1. Introdução (microbiota vs. microbioma, dados quantitativos)
2. Mecanismos moleculares (PRRs, SCFAs, citocinas, Treg/Th17) + diagrama interativo
3. GALT (Placas de Peyer, células M, DCs mucosas, IgA secretora)
4. Tolerância oral (mecanismos celulares, relação com alergias e autoimunidade)
5. Disbiose (causas, consequências, explorador comparativo)
6. DII — Doença de Crohn e Colite Ulcerosa (com análise crítica correlação/causalidade)
7. FMT — Transplante de Microbiota Fecal (evidência diferenciada por indicação)
8. Referências científicas (12 publicações primárias em Nature, Cell, Science, Lancet)
9. Conclusão crítica
10. Pensamento crítico interativo
11. Quiz de avaliação
