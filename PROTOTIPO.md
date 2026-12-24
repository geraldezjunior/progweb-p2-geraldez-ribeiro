# Protótipo — Projeto 2

Autor: Geraldez Junior

## O produto
Um sistema para grupos de RPG que permite cadastrar os jogadores e os personagens de cada um (guerreiros e magos, com nível e atributos).

## Telas do fluxo principal
1. **Jogadores:** lista dos jogadores, com o formulário "Novo jogador" ao lado e o botão Remover em cada linha (é a tela já feita em `frontend/`).
2. **Personagens do jogador:** ao escolher um jogador, a lista dos personagens dele (nome, classe, nível, vida, mana, ataque e defesa).
3. **Novo personagem:** o formulário do personagem (jogador, nome, classe e nível), com o aviso de sucesso. Na aplicação ele fica ao lado da lista, como na tela 1. Vida, mana, ataque e defesa são definidos pela API de acordo com a classe, por isso aparecem só na lista.

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Problema 3: ao salvar ou remover não aparece "Salvando…"/"Removendo…"; em rede lenta a tela parece travada e dá para clicar duas vezes em Remover | 1 (visibilidade do status do sistema) | 2 | **Resolvido (Semana 8):** o botão clicado muda para "Salvando…"/"Removendo…" e fica desabilitado até a resposta, e a lista tem o estado "carregando" (um dos quatro estados do protótipo no Figma) |
| 2 | Problema 4: os campos Nível e Nick aceitam valores inválidos e só a API recusa, depois do envio | 5 (prevenção de erros) | 2 | **Resolvido (Semanas 7 e 8)**: a regra do nick (3 a 20 letras sem acento, números ou _) e o nome obrigatório são aplicados no próprio campo. O erro aparece embaixo do campo quando ele perde o foco, o Nick não aceita mais de 20 caracteres e, se o envio falhar, o foco vai para o campo com problema. O nível do personagem segue a mesma ideia (1 a 100) |
| 3 | Problema 5: o sistema pede confirmação para remover um jogador que tem personagens e depois recusa a remoção | 5 (prevenção de erros) | 2 | **Resolvido (Semana 8):** a lista mostra quantos personagens cada jogador tem. Quando houver personagens, o Remover já vem desabilitado, com a explicação ao lado e um link para a lista deles (mudança que veio do teste com uma pessoa) |

## Wireframe e componentes
![Wireframe da tela principal](docs/s7/wireframe.jpg)

Componentes e estado como estavam na Semana 7; a organização atual está no [README](README.md).

- Componentes:
  - `App`: a tela inteira.
  - `Cabecalho`: título e subtítulo.
  - `Aviso`: a faixa com "Pronto: …" ou "Erro: …".
  - `FormJogador`: o formulário "Novo jogador".
  - `ListaJogadores`: a tabela, com o estado vazio "Nenhum jogador ainda".
  - `ItemJogador`: uma linha da tabela, com o botão Remover.
- Estado e onde ele mora:
  - a lista `jogadores` e o `aviso` moram no `App`, o pai comum do formulário e da lista;
  - `nome`, `nick` e os campos já visitados (`tocados`) moram no `FormJogador`, porque só ele precisa deles.

## Link do Figma
- **Protótipo navegável (fluxo principal):** https://www.figma.com/proto/qohLOrQ91VJvT1Y5nSnht3/Projeto-de-Web?node-id=0-1&t=IruEBqblVvAenaLa-1
- Arquivo no editor: https://www.figma.com/design/qohLOrQ91VJvT1Y5nSnht3/Projeto-de-Web?node-id=0-1&t=IruEBqblVvAenaLa-1
- Versão interativa no Figma Make (com os quatro estados da lista: sucesso, carregando, vazio e erro): https://www.figma.com/make/Ym1UqRIgmV8Z96Gofy5DPL/Prot%C3%B3tipo-RPG-Jogadores?t=DNXxzLS7PlNer9P8-1

## Teste com uma pessoa
- **Quem testou:** meu primo, usando o link do protótipo, sem explicação prévia. Tarefas: cadastrar um jogador, ver os personagens da Maria e cadastrar um personagem, e tentar remover a Maria.
- **Onde travou:**
  1. Ao tentar remover a Maria, ele travou: não esperava que fosse preciso apagar os personagens dela antes de remover o jogador. O aviso explica a regra, mas só depois do clique. **O que mudei na aplicação:** deixar a regra visível antes da ação, com o botão Remover da Maria desabilitado e a explicação "Para remover, apague antes os personagens" e um link direto para a lista de personagens dela.
  2. Nas outras tarefas (cadastrar jogador, ver personagens e cadastrar personagem) ele não travou.
