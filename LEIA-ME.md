# Site SIIGAA Engenharia e Arquitetura — reconstrução

Site estático de uma página (HTML/CSS/JS, sem dependências) refeito a partir do pacote `siigaa-recuperado.zip`
(HTML do Wayback de 17/04/2025, textos, logo e apresentação institucional).

- Abrir: `index.html` direto no navegador ou `python3 -m http.server` nesta pasta.
- Publicar: subir a pasta inteira para qualquer hospedagem (HostGator, VPS, GitHub Pages). Não precisa de PHP nem banco.
- Prints para comparação: `prints/desktop.png` (1440px) e `prints/mobile.png` (390px).

## Fiel ao original
- Todos os textos, na mesma ordem e com a grafia original (inclusive "Ínicio" no menu).
- Título de 2025 na aba. Meta description montada só com frases que já estavam no site.
- Âncoras do menu: #inicio, #quem-somos, #atuacao, #servicos, #projetos, #como-trabalhamos, #numeros, #contato.
- Cores #1a3595 / #0b1242 / #0c71c3, Montserrat 900 nos destaques, menu hambúrguer azul no celular.
- Contadores +100 / +70 / +25 animados, 3 WhatsApps e botão flutuante "Fale Conosco" com as mesmas mensagens.
  Troquei o encurtador wppredirect.com por links wa.me oficiais (mesmo número e mesma mensagem).
- Rodapé com "Desenvolvido por Agência OGS."

## Substituições (imagem do site original perdida → foto da apresentação institucional)
| Original perdido | Usado no lugar |
|---|---|
| Assets_SIIGAA_logo.webp e favicon | Logo oficial do Drive (`transparente_logotipo-siigaa-vh.png`); favicon recortado do símbolo |
| banner25, 24, 22, 21, 20 (carrossel) | Fotos de obras: Outback (bar), Kallan loja, LASPRO, T'Trans, Fast Shop |
| Kallan1, Outback-2, Fast-1 (Atuação) | As mesmas 3 fotos, tiradas do slide 7 da apresentação |
| experiencia / equipe-alocada / monitoramento (Como fazemos) | Fotos dos slides 10 e 11 (planta, obra, relatório). Os rótulos azuis sobre as fotos seguem o mockup da Barone |
| Vitor_.webp, Luciana-Falleiros2-07.webp | Fotos P&B da equipe do slide 6 |
| Fotos do portfólio (todos os 11 clientes) | Fotos da pasta de cada cliente, conferidas com os slides 20 a 34 |
| Logos Outback, Fast Shop, Starbucks, Kallan | Logos da apresentação |

## Criado do zero
- Ícones de serviço (`img/icone-civil.svg`, `icone-consultoria.svg`, `icone-projetos.svg`): desenhados em SVG nas cores do logo (azul #1a3595 e azul-claro #b2c3df), no lugar dos originais perdidos `Assets_SIIGAA_icone_*-1.webp`.

## Removido
- Mapa `Assets_SIIGAA_mapa-2.webp`: a pedido, a frase "SÃO MAIS DE 100 OBRAS ESPALHADAS POR 12 ESTADOS BRASILEIROS" ficou sozinha e centralizada.

## Espaços reservados (sem imagem equivalente no pacote)
- Logos de clientes na faixa rolante (aparecem como nome em texto): `SIIGAA_logo_alecrim`, `_laspro`, `_mubarak`, `_rexels-RH`, `_ts`, `_trans`

Para trocar: salvar o arquivo em `img/` e substituir o `<span class="logo-ph">` por um `<img>`.

## Ficou de fora
- Banner de cookies (Complianz): o site novo não usa cookies nem rastreamento, então não é necessário. Se instalarem Pixel/Analytics, volta a ser.
- A versão "desktop" e "mobile" duplicada do portfólio virou uma só seção responsiva.
