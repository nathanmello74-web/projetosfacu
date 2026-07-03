function mostrarSecao(idDaSecaoClicada) {
    // 1. Esconde todos os blocos principais primeiro
    document.getElementById('sobre').style.display = 'none';
    document.getElementById('cursos').style.display = 'none';
    document.getElementById('formacao').style.display = 'none';
    document.getElementById('projetos').style.display = 'none';
    document.getElementById('contatos').style.display = 'none';

    // 2. Mostra apenas o bloco do botão que você clicou
    document.getElementById(idDaSecaoClicada).style.display = 'block';
}

// 3. Código bônus: Quando o site abrir, mostra só a seção 'sobre' para a tela não começar vazia!
window.onload = function() {
    mostrarSecao('sobre');
};