(function(){
  var MONTHS = {m:1, s:5, r:10}, FIRST = 30, NEXT = 20;
  var CLASSES = []; for (var y = 1; y <= 8; y++) 'ABCD'.split('').forEach(function(l){ CLASSES.push(y + l); });
  var kids = [{name:'', cls:''}];
  var box = document.getElementById('kids'), qr = document.getElementById('qr'), title = document.getElementById('title');
  var account = document.getElementById('acct').textContent.replace(/\D/g, '');

  function ascii(t){ return t.replace(/ł/g,'l').replace(/Ł/g,'L').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\|/g,' '); }
  function render(){
    box.textContent = '';
    kids.forEach(function(k, i){
      var row = document.createElement('div'); row.className = 'kid';
      var name = document.createElement('input'); name.placeholder = 'Imię i nazwisko'; name.value = k.name; name.autocomplete = 'off';
      name.setAttribute('aria-label', 'Imię i nazwisko dziecka ' + (i + 1));
      var cls = document.createElement('select'); cls.setAttribute('aria-label', 'Klasa dziecka ' + (i + 1));
      [''].concat(CLASSES).forEach(function(c){ cls.add(new Option(c || 'klasa', c, false, c === k.cls)); });
      name.addEventListener('input', function(){ k.name = name.value; update(); });
      cls.addEventListener('change', function(){ k.cls = cls.value; update(); });
      row.append(name, cls);
      if (i) { var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'btn sec'; rm.textContent = 'Usuń';
        rm.addEventListener('click', function(){ kids.splice(i, 1); render(); }); row.append(rm); }
      box.append(row);
    });
    document.getElementById('add').hidden = kids.length > 3;
    update();
  }
  function update(){
    var months = MONTHS[document.querySelector('[name=period]:checked').value];
    var total = kids.reduce(function(s, k, i){ return s + (i ? NEXT : FIRST) * months; }, 0);
    var ok = kids.every(function(k){ return k.name.trim().split(/\s+/).length > 1 && k.cls; });
    document.getElementById('sum').textContent = total + ' zł';
    title.textContent = 'Składka RR - ' + kids.map(function(k){ return (k.name.trim() || 'Imię Nazwisko') + ' ' + (k.cls || 'klasa'); }).join(', ');
    document.getElementById('copy-title').disabled = !ok;
    if (!ok) { qr.textContent = 'Wpisz imię, nazwisko i klasę, a pojawi się kod QR'; return; }
    // Kod QR wg rekomendacji ZBP: tytuł maks. 32 znaki, kwota w groszach
    var t = ascii(title.textContent);
    if (t.length > 32) t = ascii('RR ' + kids.map(function(k){ return k.name.trim().split(/\s+/).pop() + ' ' + k.cls; }).join(' ')).slice(0, 32);
    var q = qrcode(0, 'M');
    q.addData('|PL|' + account + '|' + String(total * 100).padStart(6, '0') + '|Rada Rodzicow SP 53|' + t + '|||', 'Byte'); q.make();
    qr.innerHTML = q.createSvgTag({cellSize: 4, margin: 0, scalable: true});
  }
  document.querySelectorAll('[name=period]').forEach(function(r){ r.addEventListener('change', update); });
  document.getElementById('add').addEventListener('click', function(){ kids.push({name:'', cls:''}); render(); });
  render();
})();
