/* Curly Beauty - funções gerais (pesquisa) */
function abrirPesquisa() {
    var barra = document.getElementById('barraPesquisa');
    if (!barra) return;
    barra.classList.toggle('aberta');
    var campo = barra.querySelector('input');
    if (barra.classList.contains('aberta') && campo) campo.focus();
}

/* Filtro da página de produtos (produtos.html?busca=termo) */
(function () {
    var termo = new URLSearchParams(window.location.search).get('busca');
    var produtos = document.querySelectorAll('.produtos .produto, .extras .produto');
    if (!termo || !produtos.length) return;
    var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var q = norm(termo.trim()), achou = 0;
    produtos.forEach(function (p) {
        var texto = norm(p.textContent);
        var ok = texto.indexOf(q) !== -1;
        p.hidden = !ok;
        if (ok) achou++;
    });
    var aviso = document.getElementById('semResultado');
    if (aviso && !achou) aviso.classList.add('visivel');
    var campo = document.querySelector('#barraPesquisa input');
    if (campo) campo.value = termo;
})();
