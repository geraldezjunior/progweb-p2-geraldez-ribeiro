# frontend — Projeto 2 (RPG · Jogadores)

Front do Projeto 2 em React com Vite (Semana 7 de Programação Web, UEPB, 2026.2).
Entidade principal: **Jogador** (`{ id, nome, nick }`), a mesma da API do Projeto 1.
Os dados ainda ficam na memória do navegador (`src/data/jogadores.js`); a API entra depois.

```bash
npm install     # uma vez
npm run dev     # http://localhost:5173
npm run lint    # ESLint
npm run build   # gera a pasta dist/
```

O que a tela faz: lista os jogadores, cadastra (nome e nick), remove com confirmação,
mostra um aviso do resultado e um estado vazio quando não há jogadores.

Problema do `REL_HEURISTICA.md` resolvido: **problema 4** (heurística 5, prevenção de erros).
A regra do nick (`/^\w{3,20}$/`, a mesma da API) e o nome obrigatório são aplicados no próprio
campo: o erro aparece embaixo dele assim que o campo perde o foco, o Nick não aceita mais de
20 caracteres e, se o envio falhar, o foco vai para o campo com problema.
