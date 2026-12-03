(function () {
  var TOTAL = 26, KEY = 'checklist-v1';
  var grid = document.getElementById('grid');
  var state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function update() {
    var n = Object.keys(state).filter(function (k) { return state[k]; }).length;
    document.getElementById('count').textContent = n + ' / ' + TOTAL;
    document.getElementById('fill').style.width = (n / TOTAL * 100) + '%';
  }

  for (var i = 1; i <= TOTAL; i++) {
    (function (id) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tile' + (state[id] ? ' on' : '');
      b.innerHTML = '<img src="img/' + String(id).padStart(2, '0') + '.jpg" alt="Item ' + id + '" draggable="false">' +
        '<span class="chk"><svg viewBox="0 0 24 24" fill="none" stroke="#3ddc84" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6"/></svg></span>';
      b.addEventListener('click', function () {
        state[id] = !state[id];
        b.classList.toggle('on', !!state[id]);
        if (navigator.vibrate) navigator.vibrate(10);
        save(); update();
      });
      grid.appendChild(b);
    })(i);
  }

  document.getElementById('reset').addEventListener('click', function () {
    if (!confirm('Clear all checks?')) return;
    state = {}; save(); update();
    [].forEach.call(document.querySelectorAll('.tile'), function (t) { t.classList.remove('on'); });
  });
  update();

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
