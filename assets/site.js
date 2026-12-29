(function(){
  // Nagłówek i menu szkoły: tylko tło dla układu, linki prowadzą do prawdziwej strony
  var SCHOOL = [['Strona Główna','/'],['Z życia Szkoły','/aktualnosci/'],['Szkoła','/szkola/'],['Rodzice','/rodzice/'],['Uczniowie','/uczniowie/'],
    ['Bezpieczeństwo','/bezpieczenstwo/'],['Kalendarz','/wydarzenia/'],['Kontakt','/kontakt/'],['BIP','/bip/']];
  var TABS = [['index.html','Rada Rodziców'],['o-radzie.html','O Radzie Rodziców'],['kontakt.html','Kontakt z Radą Rodziców'],
    ['dzialania.html','Działania Rady Rodziców'],['fundusze.html','Fundusze Rady Rodziców'],['dokumenty.html','Dokumenty Rady Rodziców']];
  function school(x){ return '<a href="https://zaruski.edu.pl' + x[1] + '">' + x[0] + '</a>'; }
  document.querySelector('header.school').innerHTML =
    '<div class="logos"><span class="logo-ph">logo szkoły</span><button class="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button></div>' +
    '<nav id="menu" class="schoolnav" aria-label="Menu szkoły">' + SCHOOL.map(school).join('') + '</nav>' +
    '<div class="banner"><h1>Rada Rodziców</h1><p>„Szkoła i rodzice - różne role, wspólny cel”</p></div>' +
    '<p class="crumbs">' + school(['Strona główna','/']) + ' › ' + school(['Rodzice','/rodzice/']) + ' › Rada Rodziców</p>';
  var here = location.pathname.split('/').pop() || 'index.html', after = false;
  document.querySelector('.side').innerHTML = TABS.map(function(t){
    var on = t[0] === here, html = '<a href="' + t[0] + '"' + (on ? ' aria-current="page"' : '') + (after ? ' class="after"' : '') + '>' + t[1] + '</a>';
    if (on) after = true;
    return html;
  }).join('');
  document.querySelector('footer').innerHTML = '<div><nav aria-label="Stopka">' + SCHOOL.map(school).join('') + '</nav><p><b>SZKOŁA PODSTAWOWA NR 53</b><br>im. Mariusza Zaruskiego<br>ul. Rudzka 6, 01-689 Warszawa</p></div>';
  var burger = document.querySelector('.burger'), nav = document.getElementById('menu');
  burger.addEventListener('click', function(){ burger.setAttribute('aria-expanded', nav.classList.toggle('open')); });

  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click', function(){
      var label = b.textContent, el = document.getElementById(b.dataset.copy);
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(el.textContent.trim()).then(function(){
        b.textContent = 'Skopiowano'; setTimeout(function(){ b.textContent = label; }, 1500);
      });
    });
  });

  var MEETINGS = ['2027-01-26','2027-02-23','2027-03-23','2027-04-20','2027-05-25','2027-06-15'];
  var now = new Date();
  function start(d){ return new Date(d + 'T18:30'); }
  function text(d){ return start(d).toLocaleDateString('pl-PL', {weekday:'long', day:'numeric', month:'long', year:'numeric'}) + ', 18:30'; }
  var next = document.getElementById('next-meeting');
  if (next) {
    var n = MEETINGS.filter(function(d){ return start(d) > now; })[0];
    next.textContent = n ? text(n) : 'Terminy na nowy rok szkolny podamy we wrześniu.';
  }
  var list = document.getElementById('meetings');
  if (list) MEETINGS.forEach(function(d){
    var li = document.createElement('li'); li.textContent = text(d); if (start(d) < now) li.className = 'past'; list.appendChild(li);
  });
})();
