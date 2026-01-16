let btnMenuHamburguer = document.getElementById('btnMenuHamburguer');
let btnsMenu = document.getElementById('btnsMenu');
let divMenu = document.getElementById('menu');
let setaEsquerda = document.getElementById('setaEsquerda');
let setaDireita = document.getElementById('setaDireita');
let depoimento1 = document.getElementById('depoimento1');
let depoimento2 = document.getElementById('depoimento2');
let depoimento3 = document.getElementById('depoimento3');
let inputNome = document.getElementById('nome');
let inputEmail = document.getElementById('email');
let inputTelefone = document.getElementById('telefone');
let inputMensagem = document.getElementById('mensagem');
let inputEnviar = document.getElementById('enviar');

btnMenuHamburguer.addEventListener('click', () => {
    if (btnMenuHamburguer.className === 'close') {
        btnMenuHamburguer.className = 'open';
        divMenu.innerHTML = btnsMenu.innerHTML;
    } else {
        btnMenuHamburguer.className = 'close';
        divMenu.innerHTML = '';
    }
});

setaDireita.addEventListener('click', () => {
    if (depoimento1.style.display === 'flex') {
        depoimento1.style.display = 'none';
        depoimento2.style.display = 'flex';
    } else if (depoimento2.style.display === 'flex') {
        depoimento2.style.display = 'none';
        depoimento3.style.display = 'flex';
    } else {
        depoimento3.style.display = 'none';
        depoimento1.style.display = 'flex';
    }
});

setaEsquerda.addEventListener('click', () => {
    if (depoimento1.style.display === 'flex') {
        depoimento1.style.display = 'none';
        depoimento3.style.display = 'flex';
    } else if (depoimento3.style.display === 'flex') {
        depoimento3.style.display = 'none';
        depoimento2.style.display = 'flex';
    } else {
        depoimento2.style.display = 'none';
        depoimento1.style.display = 'flex';
    }
});

inputEnviar.addEventListener('click', () => {
    if (inputNome.value.length != 0 && inputEmail.value.length != 0 && inputTelefone.value.length != 0 && inputMensagem.value.length != 0) {
        alert(`Olá ${inputNome.value}, sua mensagem: "${inputMensagem.value}" foi enviada com sucesso`);
    }
});