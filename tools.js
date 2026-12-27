/* 職業の絞り込みと、戦闘中カンペ。古いiPhone(iOS 9〜)向けにES5だけで書く */
(function () {
  if (!document.addEventListener) return;
  function $(id) { return document.getElementById(id); }
  function each(list, f) { for (var i = 0; i < list.length; i++) f(list[i], i); }
  function kata(s) { return s.toLowerCase().replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }).replace(/\s/g, ''); }

  /* ---- 職業の絞り込み ---- */
  var jf = $('jf');
  if (jf) {
    jf.hidden = false; if (window.innerWidth >= 1000) jf.setAttribute('open', '');
    var jobs = document.querySelectorAll('.job'), btns = jf.querySelectorAll('.chips button'), key = 'fa-jobfilter';
    var run = function (jump) {
      var on = {}, any = false, n = 0, k;
      each(btns, function (b) {
        if (b.className !== 'on') return;
        k = b.parentNode.getAttribute('data-k'); (on[k] = on[k] || []).push(b.getAttribute('data-v')); any = true;
      });
      each(jobs, function (j) {
        var f = j.getAttribute('data-f') || '', ok = true, g, i, hit;
        for (g in on) {
          hit = 0;
          for (i = 0; i < on[g].length; i++) if (f.indexOf('|' + on[g][i] + '|') >= 0) hit++;
          if (g === 'とくちょう' ? hit < on[g].length : !hit) ok = false;
        }
        j.style.display = ok ? '' : 'none'; if (ok) n++;
      });
      each(document.querySelectorAll('.jobs'), function (box) {
        var show = false, h = box.previousElementSibling;
        each(box.querySelectorAll('.job'), function (j) { if (j.style.display !== 'none') show = true; });
        box.style.display = show ? '' : 'none'; if (h && h.nodeName === 'H3') h.style.display = show ? '' : 'none';
      });
      $('jn').innerHTML = any ? n + '職が当てはまります' + (n ? '' : '。条件を減らしてください') : '全' + jobs.length + '職';
      $('jx').style.visibility = any ? 'visible' : 'hidden';
      var save = []; each(btns, function (b) { if (b.className === 'on') save.push(b.getAttribute('data-v')); });
      try { sessionStorage.setItem(key, save.join('|')); } catch (e) {}
    };
    each(btns, function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { b.className = b.className === 'on' ? '' : 'on'; b.setAttribute('aria-pressed', b.className === 'on'); run(); }, false);
    });
    $('jx').addEventListener('click', function () { each(btns, function (b) { b.className = ''; b.setAttribute('aria-pressed', 'false'); }); run(); }, false);
    /* 別のページから職業へ飛んできたときは、しぼり込みを戻さない（隠れてしまうため） */
    var old = ''; try { old = location.hash ? '' : sessionStorage.getItem(key) || ''; } catch (e) {}
    each(btns, function (b) { if (old && ('|' + old + '|').indexOf('|' + b.getAttribute('data-v') + '|') >= 0) { b.className = 'on'; b.setAttribute('aria-pressed', 'true'); } });
    if (old) jf.setAttribute('open', '');
    run();
    window.addEventListener('hashchange', function () {
      var t = $(location.hash.slice(1)), n = t;
      while (n && n !== document) { if (n.style && n.style.display === 'none') { $('jx').click(); t.scrollIntoView(); return; } n = n.parentNode; }
    }, false);
  }

  /* ---- 戦闘中カンペ ---- */
  var pick = $('kpick'), cards = $('kcards');
  if (pick) {
    var kc = cards.querySelectorAll('.kc'), back = cards.querySelector('.kback'), q = $('kq'), top = 0;
    back.hidden = false; q.parentNode.hidden = false;
    var show = function () {
      var id = location.hash.slice(1), hit = false;
      each(kc, function (c) { var on = c.id === id; c.style.display = on ? 'block' : 'none'; if (on) hit = true; });
      if (hit && pick.style.display !== 'none') top = window.pageYOffset;
      pick.style.display = hit ? 'none' : ''; cards.style.display = hit ? '' : 'none';
      window.scrollTo(0, hit ? 0 : top);
    };
    window.addEventListener('hashchange', show, false);
    each(pick.querySelectorAll('.kb a'), function (a) { a.addEventListener('click', function () { top = window.pageYOffset; }, false); });
    q.addEventListener('input', function () {
      var v = kata(q.value);
      each(pick.querySelectorAll('.kg'), function (g) {
        var as = g.querySelectorAll('.kb a'), n = 0;
        if (!as.length) return;
        each(as, function (a) {
          var c = $(a.getAttribute('href').slice(1)), ok = !v || kata(a.textContent + c.querySelector('.kt').textContent).indexOf(v) >= 0;
          a.style.display = ok ? '' : 'none'; if (ok) n++;
        });
        g.style.display = n ? '' : 'none';
      });
    }, false);
    show();
  }
})();
