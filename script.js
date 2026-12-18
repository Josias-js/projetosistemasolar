const painel = document.querySelector("#painel-astro");
const textoPainel = document.querySelector("#texto-painel");
const seletorFundo = document.querySelector("#seletor-fundo");
const btnDestaque = document.querySelector("#btn-destaque");
const btnRestaurar = document.querySelector("#btn-restaurar");

const COR_FUNDO_INICIAL = "#172033";
const COR_TEXTO_INICIAL = "#ffffff";
const TAMANHO_FONTE_INICIAL = "16px";
const OPCAO_INICIAL = "#172033";

const COR_TEXTO_DESTAQUE = "#fde047";
const TAMANHO_FONTE_DESTAQUE = "20px";

function mudarFundo() {
    painel.style.backgroundColor = seletorFundo.value;
}

function destacarComponente() {
    textoPainel.style.color = COR_TEXTO_DESTAQUE;
    textoPainel.style.fontSize = TAMANHO_FONTE_DESTAQUE;
}

function restaurarComponente() {
    painel.style.backgroundColor = COR_FUNDO_INICIAL;
    textoPainel.style.color = COR_TEXTO_INICIAL;
    textoPainel.style.fontSize = TAMANHO_FONTE_INICIAL;
    seletorFundo.value = OPCAO_INICIAL;
}

seletorFundo.addEventListener("change", mudarFundo);
btnDestaque.addEventListener("click", destacarComponente);
btnRestaurar.addEventListener("click", restaurarComponente);