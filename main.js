// Som Pom
function tocaSom(idElementoAudio){
    document.querySelector(idElementoAudio).play();
}

// Lista com todas as teclas
const listaTeclas = document.querySelectorAll('.tecla');

// exemplo de função anonima  .onclick por exemplo. NAO É NECESSARIO DAR NOME)
for (let contador = 0; contador < listaTeclas.length; contador++) {

    // armazena todos os elementos com a iteração do contador
    const tecla = listaTeclas[contador];

    // seleciona a class contido no elemento
    const instrumento = tecla.classList[1]; 
    
    // template string
    const idAudio = `#som_${instrumento}`;

    // função anonima (por padrão o js chama automat. a função, por isso é criado essa função anonima para ser executada somente quando tiver o evento
    tecla.onclick = function () {
        tocaSom(idAudio);
    }
}