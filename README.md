# truco-online-demo
Protótipo de um jogo de Truco online.

### Componentes do Jogo
--------------------------------
#### Entidades:
	
- Carta:
    - Naipe: enum
    - numero: numero
- Baralho: Carta[52]
- Jogador:
    - id
    - Mão: Carta[3]
- Sessao:
    - jogadores: Jogador[2 | 4]
    - Vira: Carta
    - rodada: inteiro
    - valor_tento: inteiro 1 | 3 | 6 | 12

#### Estados:
- Distribuindo carta — Quando as cartas são distribuidas e o vira é definido.

- Jogando — quando o jogador dententor da vez atual decide sua jogada (descer carta na mesa ou trucar)
- Truco — quando um jogador decide trucar e nisso esperar a resposta do adversário.
- Empache — quando a rodada termina empatada.
- Fim_rodada — quando as 3 rodadas chegam ao fim e o vencedor é definido.

- Fim_jogo 

### Loop: 
		
#### 1 - Inicio de jogo
- Inicia um novo jogo.
- Determina um "dealer"
- Distribui-se as cartas para cada jogador (set Mão)

#### Rodada
- Jogador pode escolher carta na mão para jogar.
- Ou poderá escolher "gritar truco" (apostar)
- O adversário irá escolher se aceita o truco, aumenta a aposta, ou correr.

#### Truco
- Se um jogador grita truco ele aguarda a resposta do adversário.
- 3 possíveis respostas:
    - Aceite — o adversário aceita o truco e o tento passa a valer 3.
    - Dobra (seis) — o adversário dobra a aposta e o valor do tento passa a valer 6.
    - Correr — o adversário desiste da mão e o jogador ganha o valor do tento atual.
