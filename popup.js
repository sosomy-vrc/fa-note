/* 名前をタップすると説明を出す。古いiPhone(iOS 9〜)向けにES5だけで書く。データは terms.js の FA_TERMS */
(function () {
  var data = window.FA_TERMS;
  if (!data || !document.addEventListener) return;
  var bg, box, body, closeBtn, from = null;

  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function make() {
    bg = el('div', 'pop-bg');
    box = el('div', 'pop'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    closeBtn = el('button', 'pop-x'); closeBtn.type = 'button'; closeBtn.innerHTML = '&times;';
    closeBtn.setAttribute('aria-label', '閉じる');
    body = el('div', 'pop-body');
    box.appendChild(closeBtn); box.appendChild(body);
    document.body.appendChild(bg); document.body.appendChild(box);
    bg.addEventListener('click', close, false);
    closeBtn.addEventListener('click', close, false);
  }
  function close() {
    if (!box) return;
    bg.style.display = box.style.display = 'none';
    if (from) { from.focus(); from = null; }
  }
  function open(a, term) {
    if (!box) make();
    /* パッシブの欄から開いたらパッシブを、技の欄なら技を先に出す */
    var first = a.getAttribute('data-f'), cards = term[1], order = [], i, j, c, h;
    for (i = 0; i < cards.length; i++) if (cards[i][0] === first) order.push(cards[i]);
    for (i = 0; i < cards.length; i++) if (cards[i][0] !== first) order.push(cards[i]);
    h = '';
    for (i = 0; i < order.length; i++) {
      c = order[i];
      h += '<div class="pop-card"><span class="pop-k">' + c[0] + '</span><b class="pop-n">' + c[1] + '</b><dl>';
      for (j = 0; j < c[2].length; j++) h += '<dt>' + c[2][j][0] + '</dt><dd>' + c[2][j][1] + '</dd>';
      h += '</dl><a class="pop-more" href="' + c[3] + '">表で見る</a></div>';
    }
    if (order.length > 1) {
      c = []; for (i = 0; i < order.length; i++) c.push(order[i][0]);
      h = '<p class="pop-note">' + order.length + '件あります：' + c.join('、') + '</p>' + h;
    }
    if (term[2]) h = '<p class="pop-note">' + term[2] + '</p>' + h;
    body.innerHTML = h;
    box.setAttribute('aria-label', term[0] + 'の説明');
    bg.style.display = box.style.display = 'block';
    body.scrollTop = 0;
    from = a; closeBtn.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document && t.nodeName !== 'A') t = t.parentNode;
    if (!t || t === document) return;
    if (/^pop-more/.test(t.className)) { from = null; close(); return; }
    if (t.className !== 't' || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var term = data[t.getAttribute('data-t')];
    if (!term) return;
    e.preventDefault(); open(t, term);
  }, false);
  /* 折りたたみの中へ飛ぶときは、先に開く */
  function reveal() {
    var id = decodeURIComponent(location.hash.slice(1)), t = id && document.getElementById(id), n = t, shut = false;
    if (t && t.nextElementSibling && t.nextElementSibling.nodeName === 'DETAILS' && !t.firstChild) n = t.nextElementSibling;   /* 折りたたみの直前に置いた目印 */
    while (n) { if (n.nodeName === 'DETAILS' && !n.hasAttribute('open')) { n.setAttribute('open', ''); shut = true; } n = n.parentNode; }
    if (shut) t.scrollIntoView();
  }
  window.addEventListener('hashchange', reveal, false);
  reveal();
  document.addEventListener('keydown', function (e) { if (e.keyCode === 27) close(); }, false);
})();
