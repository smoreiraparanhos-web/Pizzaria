// Vitrine do topo: trocar sabor e tamanho já muda a pizza só com CSS (:has), mesmo sem JS.
// Aqui o JS acrescenta o preço, lido do botão do cardápio (a única fonte dos preços), e põe a
// pizza escolhida na sacola clicando nesse mesmo botão: vitrine e cardápio nunca divergem.

const reduzir = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function iniciarVitrine() {
  const vitrine = document.querySelector('.vitrine');
  const pedir = document.getElementById('vitrine-pedir');
  if (!vitrine || !pedir) return;
  const preco = document.getElementById('vitrine-preco');
  const escolha = document.getElementById('vitrine-escolha');
  const lista = vitrine.querySelector('.sabores-lista');
  const sabores = [...vitrine.querySelectorAll('input[name="sabor"]')];
  const marcado = (nome) => vitrine.querySelector(`input[name="${nome}"]:checked`);

  function botaoDoCardapio() {
    const sabor = marcado('sabor'); const tamanho = marcado('tamanho');
    if (!sabor || !tamanho) return null;
    return document.querySelector(`.opcao[data-item="${CSS.escape(sabor.dataset.nome)}"][data-tamanho="${CSS.escape(tamanho.value)}"]`);
  }

  function atualizar(anunciar = false) {
    const botao = botaoDoCardapio();
    preco.textContent = botao ? botao.querySelector('.opcao-preco').textContent : '';
    pedir.disabled = !botao;
    if (anunciar) escolha.textContent = `${marcado('sabor').dataset.nome}, ${marcado('tamanho').value}`;
    // no celular os sabores viram uma faixa que rola de lado: centraliza o escolhido
    const item = marcado('sabor')?.closest('li');
    if (item && lista.scrollWidth > lista.clientWidth + 4) {
      lista.scrollTo({ left: item.offsetLeft - (lista.clientWidth - item.offsetWidth) / 2, behavior: reduzir() ? 'auto' : 'smooth' });
    }
  }

  function passo(direcao) {
    const atual = sabores.findIndex((s) => s.checked);
    const proximo = sabores[(atual + direcao + sabores.length) % sabores.length];
    proximo.checked = true;
    proximo.dispatchEvent(new Event('change', { bubbles: true }));
  }

  vitrine.addEventListener('change', () => atualizar(true));
  vitrine.querySelector('.sabores-anterior')?.addEventListener('click', () => passo(-1));
  vitrine.querySelector('.sabores-proximo')?.addEventListener('click', () => passo(1));
  pedir.addEventListener('click', () => {
    botaoDoCardapio()?.click();
    pedir.classList.remove('pulsou');
    void pedir.offsetWidth; // reinicia a animação
    pedir.classList.add('pulsou');
  });
  atualizar();
}

// Com itens na sacola, o botão do topo deixa de abrir uma conversa vazia e passa a abrir o
// pedido pronto: assim ninguém pula a sacola sem querer.
export function iniciarAtalhoDaSacola() {
  const barra = document.getElementById('sacola-barra');
  const topo = document.querySelector('.botao-topo');
  const abrir = document.getElementById('sacola-abrir');
  if (!barra || !topo || !abrir) return;
  const rotulo = topo.querySelector('span');
  const aviso = topo.querySelector('.sr'); // "(abre o WhatsApp)": só vale enquanto o botão leva ao WhatsApp
  const original = rotulo.textContent;
  const sincronizar = () => {
    const comItens = !barra.hidden;
    rotulo.textContent = comItens ? `Ver pedido (${document.getElementById('sacola-qtd').textContent})` : original;
    if (aviso) aviso.hidden = comItens;
    topo.classList.toggle('com-itens', comItens);
  };
  topo.addEventListener('click', (e) => {
    if (barra.hidden) return;
    e.preventDefault();
    abrir.click();
  });
  new MutationObserver(sincronizar).observe(barra, { attributes: true, subtree: true, childList: true, characterData: true });
  sincronizar();
}
