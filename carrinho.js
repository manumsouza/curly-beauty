/* Curly Beauty - carrinho (localStorage) + finalização via WhatsApp */
(function () {
    var CHAVE = 'curlyBeautyCarrinho';
    var WHATSAPP = '5511933908995';

    function ler() { try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; } }
    function salvar(c) { try { localStorage.setItem(CHAVE, JSON.stringify(c)); } catch (e) {} }
    function preco(t) { return parseFloat(t.replace(/[^\d,]/g, '').replace(',', '.')) || 0; }
    function moeda(v) { return 'R$ ' + v.toFixed(2).replace('.', ','); }
    function total(c) { return c.reduce(function (s, i) { return s + i.preco * i.qtd; }, 0); }

    function aviso(texto) {
        var a = document.createElement('div');
        a.className = 'aviso-carrinho';
        a.textContent = texto;
        document.body.appendChild(a);
        setTimeout(function () { a.remove(); }, 1800);
    }

    function contador() {
        var n = ler().reduce(function (s, i) { return s + i.qtd; }, 0);
        document.querySelectorAll('.botao-comprar').forEach(function (a) {
            a.innerHTML = '&#9825; CARRINHO' + (n ? ' (' + n + ')' : '');
        });
    }

    /* Adicionar ao carrinho (home e produtos) */
    document.addEventListener('click', function (e) {
        var b = e.target.closest('[data-adicionar]');
        if (!b) return;
        var p = b.closest('.produto');
        var nome = p.dataset.nome;
        var c = ler();
        var item = c.find(function (i) { return i.nome === nome; });
        if (item) item.qtd++;
        else c.push({
            nome: nome,
            preco: preco(p.querySelector('.preco').textContent),
            img: p.querySelector('img').getAttribute('src'),
            qtd: 1
        });
        salvar(c);
        contador();
        aviso(nome + ' adicionado ao carrinho!');
    });

    /* Página do carrinho */
    var lista = document.getElementById('itensCarrinho');
    var totalEl = document.getElementById('total');

    function desenhar() {
        if (!lista) return;
        var c = ler();
        if (!c.length) {
            lista.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
        } else {
            lista.innerHTML = c.map(function (i, n) {
                return '<div class="item-carrinho">' +
                    '<img src="' + i.img + '" alt="' + i.nome + '">' +
                    '<div class="item-nome">' + i.nome + '<small>' + moeda(i.preco) + ' cada</small></div>' +
                    '<div class="item-qtd">' +
                    '<button type="button" data-acao="menos" data-i="' + n + '" aria-label="Diminuir">−</button>' +
                    '<span>' + i.qtd + '</span>' +
                    '<button type="button" data-acao="mais" data-i="' + n + '" aria-label="Aumentar">+</button>' +
                    '</div>' +
                    '<button type="button" class="item-remover" data-acao="remover" data-i="' + n + '">Remover</button>' +
                    '</div>';
            }).join('');
        }
        totalEl.textContent = 'Total: ' + moeda(total(c));
        contador();
    }

    if (lista) {
        lista.addEventListener('click', function (e) {
            var b = e.target.closest('[data-acao]');
            if (!b) return;
            var c = ler(), n = +b.dataset.i;
            if (b.dataset.acao === 'mais') c[n].qtd++;
            if (b.dataset.acao === 'menos') c[n].qtd--;
            if (b.dataset.acao === 'remover' || c[n].qtd < 1) c.splice(n, 1);
            salvar(c);
            desenhar();
        });

        var fin = document.getElementById('btnFinalizar');
        if (fin) fin.addEventListener('click', function () {
            var c = ler();
            if (!c.length) { aviso('Seu carrinho está vazio.'); return; }
            var msg = 'Olá! Vim pelo site da Curly Beauty e gostaria de fazer este pedido:\n\n';
            c.forEach(function (i) { msg += '• ' + i.qtd + 'x ' + i.nome + ' — ' + moeda(i.preco * i.qtd) + '\n'; });
            msg += '\nTotal: ' + moeda(total(c)) + '\n\nPoderia me ajudar com a forma de pagamento e a entrega?';
            window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
        });
        desenhar();
    }
    contador();
})();
