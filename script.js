// ================================
// GERADOR DE SENHAS
// Desenvolvido por:
// Thailyse Nascimento Rodrigues
// ================================

const numeroSenha = document.querySelector(".parametro-senha__texto");
const botoes = document.querySelectorAll(".parametro-senha__botao");
const campoSenha = document.querySelector("#campo-senha");
const checkbox = document.querySelectorAll(".checkbox");
const forcaSenha = document.querySelector(".forca");
const valorEntropia = document.querySelector(".entropia");

let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%&*?";

botoes[0].addEventListener("click", diminuirTamanho);
botoes[1].addEventListener("click", aumentarTamanho);

checkbox.forEach(item => {
    item.addEventListener("click", gerarSenha);
});

// -----------------------------

function diminuirTamanho(){

    if(tamanhoSenha > 1){
        tamanhoSenha--;
    }

    numeroSenha.textContent = tamanhoSenha;
    gerarSenha();

}

// -----------------------------

function aumentarTamanho(){

    if(tamanhoSenha < 20){
        tamanhoSenha++;
    }

    numeroSenha.textContent = tamanhoSenha;
    gerarSenha();

}

// -----------------------------

function gerarSenha(){

    let caracteres = "";

    if(checkbox[0].checked){
        caracteres += letrasMaiusculas;
    }

    if(checkbox[1].checked){
        caracteres += letrasMinusculas;
    }

    if(checkbox[2].checked){
        caracteres += numeros;
    }

    if(checkbox[3].checked){
        caracteres += simbolos;
    }

    if(caracteres.length === 0){

        campoSenha.value = "";

        valorEntropia.textContent =
        "Selecione pelo menos uma característica.";

        forcaSenha.classList.remove("fraca","media","forte");

        return;

    }

    let senha = "";

    for(let i=0; i<tamanhoSenha; i++){

        const indice =
        Math.floor(Math.random()*caracteres.length);

        senha += caracteres[indice];

    }

    campoSenha.value = senha;

    classificarSenha(caracteres.length);

}

// -----------------------------

function classificarSenha(tamanhoAlfabeto){

    const entropia =
    tamanhoSenha * Math.log2(tamanhoAlfabeto);

    forcaSenha.classList.remove("fraca","media","forte");

    if(entropia > 57){

        forcaSenha.classList.add("forte");

    }else if(entropia > 35){

        forcaSenha.classList.add("media");

    }else{

        forcaSenha.classList.add("fraca");

    }

    const dias = Math.floor(
        Math.pow(2,entropia) /
        (100e6*60*60*24)
    );

    if(dias < 1){

        valorEntropia.textContent =
        "Um computador pode descobrir essa senha em menos de 1 dia.";

    }else{

        valorEntropia.textContent =
        "Um computador pode levar aproximadamente " +
        dias.toLocaleString("pt-BR") +
        " dias para descobrir essa senha.";

    }

}

// Gera a primeira senha automaticamente
gerarSenha();