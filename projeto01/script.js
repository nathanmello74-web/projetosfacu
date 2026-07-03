function mostrarSecao(idDaSecaoClicada) {
    // Esconde todos os blocos principais primeiro
    document.getElementById('sobre').style.display = 'none';
    document.getElementById('cursos').style.display = 'none';
    document.getElementById('formacao').style.display = 'none';
    document.getElementById('projetos').style.display = 'none';
    document.getElementById('contatos').style.display = 'none';

    //  Mostra apenas o bloco do botão  clicado
    document.getElementById(idDaSecaoClicada).style.display = 'block';
}

// Quando o site abrir, mostra só a seção 'sobre' para a tela não começar vazia!
window.onload = function() {
    mostrarSecao('sobre');
};