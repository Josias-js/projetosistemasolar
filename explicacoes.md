# Integrante: Josias

Minha contribuição: Desenvolvimento da página inicial e da base do CSS. Como o CSS base foi a minha parte, a paleta de cores das demais páginas seguiu a página inicial, que foi criada primeiro.

Arquivo e trecho/seletor: 'index.html' (header, nav, main, section class='cartao', footer class='rodap') e 'style.css' (body, .cabecario, #menunavegacao, .cartao, .rodap).

Decisão de HTML ou CSS e seu efeito: Separei a estrutura com header, main e footer; para organizar e estilizar melhor dentro do main, separei os blocos com section e criei a classe '.cartao1' e 'cartao2' para reutilizar o mesmo estilo nos cartões, apenas com a alteração para que os elementos aparecessem em coluna, já que no dois não à o uso de imagem Dentro do header, criei um menu de navegação com 'nav' e links ('a') que levam às outras páginas. Também defini a fonte com 'font-family' em elementos de destaque, como 'h1' e 'a'.

Interação que consigo explicar:

Teste ou problema investigado: Testei o efeito ':hover' nos links do menu de navegação ('#menunavegacao > a').

O que foi observado e o que foi corrigido: Ao testar o ':hover' no menu de navegação, o link navegava para a outra página, mas não mudava de cor ao passar o mouse. Pedi ajuda ao Gemini para verificar se havia erro de sintaxe, e ele apontou que havia um espaço indevido em 'a :hover'. Corrigi removendo o espaço para 'a:hover', e a mudança de cor passou a funcionar.