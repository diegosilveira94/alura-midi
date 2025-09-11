// Som Pom
let contadorBotao = 0; // #DESAFIO 01
let contadorQuartoElemento = 0; // #DESAFIO 03

function tocaSom(idElementoAudio) {
  contadorBotao = contadorBotao + 1; // #DESAFIO 01
  console.log(`Contador botão: ${contadorBotao}`); // #DESAFIO 01
  document.querySelector(idElementoAudio).play();
}

// Incrementa e é chamado somente quando o 4º elemento é clicado
//#DESAFIO 03
function qtdCliquesQuartoElemento(indice) {
  if (indice === 3) {
    contadorQuartoElemento++;
    console.log(`Cliques no 4º botão: ${contadorQuartoElemento}`);
  }
}

const listaTeclas = document.querySelectorAll(".tecla"); // Lista com todas as teclas

for (let contador = 0; contador < listaTeclas.length; contador++) {
  const tecla = listaTeclas[contador];
  const instrumento = tecla.classList[1];
  const idAudio = `#som_${instrumento}`;
  // função anônima
  tecla.onclick = function () {
    tocaSom(idAudio);
    qtdCliquesQuartoElemento(contador); //#DESAFIO 03
  };
}

console.log(listaTeclas); // #DESAFIO 02

// Você está desenvolvendo um aplicativo de teclado MIDI virtual em JavaScript e já realizou o desafio de selecionar todos os botões de um array: utilizar um método para selecionar todos os botões de uma só vez no console. Sua tarefa é refatorar a função criada anteriormente para que ela seja capaz de incrementar o contador em 1, e o valor atualizado do contador deve ser exibido no console do navegador, sempre que o quarto elemento do array de botões for clicado.
