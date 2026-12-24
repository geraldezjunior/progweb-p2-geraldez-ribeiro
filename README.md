# Projeto 2 — RPG de Turnos

Autor: Geraldez Ribeiro de Medeiros Junior · Programação Web, UEPB, 2026.2

Aplicação de página única em React (Vite) para grupos de RPG: cadastro dos **jogadores** e dos
**personagens** de cada um (guerreiros e magos). Os dados vêm da API do Projeto 1 e são gravados nela.

## Links

| O quê                          | Endereço                                                                                           |
| ------------------------------ | -------------------------------------------------------------------------------------------------- |
| Aplicação publicada            | https://progweb-p2-geraldez-ribeiro.vercel.app                                                     |
| API publicada                  | https://progweb-p1-geraldez-ribeiro.onrender.com/jogadores                                         |
| Repositório do Projeto 1 (API) | https://github.com/geraldezjunior/progweb-p1-geraldez-ribeiro                                      |
| Protótipo navegável no Figma   | https://www.figma.com/proto/qohLOrQ91VJvT1Y5nSnht3/Projeto-de-Web?node-id=0-1&t=IruEBqblVvAenaLa-1 |

A API usa o plano grátis do Render: depois de 15 minutos sem acesso ela dorme e leva cerca de um
minuto para acordar, e o banco volta aos dados de exemplo a cada reinício.

## Como rodar

Precisa do Node 22.13 ou superior.

```bash
# 1. API (repositório do Projeto 1), em http://localhost:3000
cd backend
npm install
npm start

# 2. Frontend (este repositório), em http://localhost:5173
cd frontend
npm install
npm run dev
```

O endereço da API vem da variável `VITE_API_URL`; sem ela, vale `http://localhost:3000`
(veja `frontend/.env.example`). Para conferir o código: `npm run lint` e `npm run build`.

## Rotas

| Rota                       | Tela                                                |
| -------------------------- | --------------------------------------------------- |
| `/`                        | Vai para `/jogadores`                               |
| `/jogadores`               | Listar, cadastrar, editar e remover jogadores       |
| `/personagens`             | Listar, cadastrar, editar e remover personagens     |
| `/personagens?jogadorId=1` | A mesma tela, só com os personagens daquele jogador |
| qualquer outra             | Página não encontrada                               |

## Organização do código

```
frontend/src/
├── pages/        uma tela por rota: guardam o estado e falam com os services
├── components/   recebem props e avisam o pai; nenhum conhece a API
└── services/     api.js (o único com fetch), os caminhos de cada entidade e as regras dos campos
```

Cada lista tem quatro estados, desenhados por `EstadoLista`: carregando, erro (com "Tentar de novo"),
vazio e sucesso. As mensagens de regra da API, como "Nick já está em uso", aparecem no aviso da página.

## Os três problemas do REL_HEURISTICA.md

| Problema                                                        | Antes (Projeto 1)                                                             | Depois (Projeto 2)                                                                             | Onde está                                          |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 3: sem aviso ao salvar ou remover (heurística 1)                | Em rede lenta a tela parecia travada e dava para clicar duas vezes em Remover | O botão muda para "Salvando…" ou "Removendo…" e os botões ficam desabilitados até a resposta   | `BotoesFormulario`, `BotoesItem`                   |
| 4: Nível e Nick aceitavam valores inválidos (heurística 5)      | O erro só aparecia depois do envio, vindo da API                              | O erro aparece embaixo do campo quando ele perde o foco, e o formulário inválido não é enviado | `jogadorRegras.js`, `personagemRegras.js`, `Campo` |
| 5: pedia confirmação e depois recusava a remoção (heurística 5) | A regra só aparecia depois de confirmar                                       | Com personagens, o Remover já vem desabilitado, com a explicação e um link para a lista deles  | `ItemJogador`                                      |

Telas do Projeto 1, antes da mudança:

- Problema 3: ![Nenhum aviso enquanto remove](docs/antes/problema-3.png)
- Problema 4: ![Nível 200 enviado](docs/antes/problema-4.png)
- Problema 5: ![Pede confirmação e depois recusa](docs/antes/problema-5.png)

O protótipo e o teste com uma pessoa estão no [PROTOTIPO.md](PROTOTIPO.md).

## Deploy

- **API (Render):** Root Directory `backend`, build `npm install`, start `npm start` e a variável
  `CORS_ORIGIN` com o endereço da aplicação na Vercel.
- **Frontend (Vercel):** Root Directory `frontend` e a variável `VITE_API_URL` com o endereço da API.
  O `vercel.json` devolve o `index.html` em qualquer rota, para que recarregar `/personagens` funcione.

## Outras pastas

`s7/banco-react` é o exercício da Semana 7 e não faz parte da aplicação.
