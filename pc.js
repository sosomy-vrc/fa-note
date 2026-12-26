/* PC表示の左の目次で、いま読んでいる見出しに印を付ける */
(function () {
  var toc = document.querySelector('.toc');
  if (!toc || !window.matchMedia || !window.requestAnimationFrame) return;
  var wide = window.matchMedia('(min-width:1000px)'), links = toc.querySelectorAll('a'), marks = [], now = null, wait = false, i;
  for (i = 0; i < links.length; i++) marks.push(document.getElementById(links[i].getAttribute('href').slice(1)));
  function update() {
    wait = false;
    if (!wide.matches) return;
    var k = 0, end = window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 2, a;
    for (i = 0; i < marks.length; i++) if (marks[i] && marks[i].getBoundingClientRect().top <= (end ? window.innerHeight : 120)) k = i;
    a = links[k];
    if (a === now) return;
    if (now) now.className = now.className.replace(' now', '');
    a.className += ' now'; now = a;
    if (a.offsetTop < toc.scrollTop + 40 || a.offsetTop > toc.scrollTop + toc.clientHeight - 60) toc.scrollTop = a.offsetTop - toc.clientHeight / 3;
  }
  function ask() { if (!wait) { wait = true; window.requestAnimationFrame(update); } }
  window.addEventListener('scroll', ask, false);
  window.addEventListener('resize', ask, false);
  if (links.length) update();
})();
