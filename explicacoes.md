# Integrante: Josias

Minha contribuição: Desenvolvimento da página inicial e da base do CSS. Como o CSS base foi a minha parte, a paleta de cores das demais páginas seguiu a página inicial, que foi criada primeiro.

Arquivo e trecho/seletor: 'index.html' (header, nav, main, section class='cartao', footer class='rodap') e 'style.css' (body, .cabecario, #menunavegacao, .cartao, .rodap).

Decisão de HTML ou CSS e seu efeito: Separei a estrutura com header, main e footer; para organizar e estilizar melhor dentro do main, separei os blocos com section e criei a classe '.cartao1' e 'cartao2' para reutilizar o mesmo estilo nos cartões, apenas com a alteração para que os elementos aparecessem em coluna, já que no dois não à o uso de imagem Dentro do header, criei um menu de navegação com 'nav' e links ('a') que levam às outras páginas. Também defini a fonte com 'font-family' em elementos de destaque, como 'h1' e 'a'.

Interação que consigo explicar:

Teste ou problema investigado: Testei o efeito ':hover' nos links do menu de navegação ('#menunavegacao > a').

O que foi observado e o que foi corrigido: Ao testar o ':hover' no menu de navegação, o link navegava para a outra página, mas não mudava de cor ao passar o mouse. Pedi ajuda ao Gemini para verificar se havia erro de sintaxe, e ele apontou que havia um espaço indevido em 'a :hover'. Corrigi removendo o espaço para 'a:hover', e a mudança de cor passou a funcionar.

----------------------------------------------------------------------------------------------------------------------

# Integrante: Robson

Minha contribuição: Fiquei responsável pela página de curiosidades do Sistema Solar. Coloquei algumas curiosidades sobre os planetas em forma de listas e também links para outros sites com informações sobre o Sistema Solar. Além disso, fiz algumas mudanças nos botões do menu.

Arquivo e trecho/seletor: `curiosidades.html` (header, nav, main, section, ul, li e links a) e `style.css` (.cartao2 ul, .cartao2 li, .cartao2 a e #menunavegacao > a).

Decisão de HTML ou CSS e seu efeito: Usei ul e li para organizar as curiosidades em listas e a tag a para colocar os links. Aproveitei os cartões que já existiam no CSS para manter o mesmo estilo da página inicial. Também coloquei uma cor de fundo nos botões, aumentei o espaçamento e adicionei bordas arredondadas.

Interação que consigo explicar: O :hover, que faz os botões mudarem de cor quando passo o mouse por cima.

Teste ou problema investigado: Testei a imagem de fundo e as mudanças que fiz nos botões do menu.

O que foi observado e o que foi corrigido: A imagem de fundo não aparecia porque eu tinha esquecido de colocar url() no endereço. Depois que corrigi, funcionou normalmente. Também testei as cores dos botões e o efeito de passar o mouse por cima.

# Integrante: Matheus

Minha contribuição: Desenvolvimento da página "planetas.html" com os cartões do Sol e dos oito planetas usando Flexbox para organizar o layout, além dos ajustes visuais nos cartões, nas imagens e no fundo do CSS para deixar a página funcional e com visual temático.

Arquivo e trecho/seletor: 'planetas.html' (header, nav, main, section class='cartao', footer class='rodap') e 'style.css' (body, .cabecario, #menunavegacao, .cartao, .rodap).

Decisão de HTML ou CSS e seu efeito: Estruturei a página com header, nav, main e footer para manter o mesmo padrão do site, e organizei os cartões do Sol e dos planetas dentro de uma section com '.planetas' e '.card' usando 'display: flex', 'flex-wrap: wrap' e 'gap' para os cartões se alinharem e quebrarem linha automaticamente conforme a largura da tela. Também apliquei 'transform: translateY(-8px)' no ':hover' do '.card' para dar destaque ao passar o mouse e ajustei o fundo do 'body' para escuro com degradê e texto claro para melhorar o contraste.

Interação que consigo explicar:

Teste ou problema investigado: Testei a exibição das imagens dos astros dentro dos cartões, especialmente a da Terra e a inclusão do Sol, além do contraste do fundo da página com os cartões e links do menu.

O que foi observado e o que foi corrigido: Ao testar a imagem da Terra no cartão escuro, faltava a classe correspondente no HTML e aparecia borda/fundo indesejado, além de o Sol ainda não estar nos cartões e o ':hover' escuro ficar difícil de ver sobre o fundo do 'body'. Apliquei os ajustes de enquadramento e recorte nas imagens no CSS, adicionei o cartão do Sol no HTML e refinei o degradê do 'body' e a cor do ':hover' no menu para manter boa leitura.