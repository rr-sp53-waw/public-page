(function(){
  // Menu jak na stronie szkoły; linki prowadzą do prawdziwej strony, "Rada Rodziców" do prototypu
  var SCHOOL = [
    ['Strona Główna','/'],['Z życia Szkoły','/aktualnosci/'],
    ['Szkoła','/szkola/',[['Nasz kurs, wartości i cele','/szkola/nasz-kurs/'],['Dokumenty szkoły','/szkola/dokument/'],['Nasz zespół','/szkola/nasz-zespol/'],
      ['Sekretariat szkoły','/sekretariat-szkoly/'],['Z tradycją w przyszłość','/szkola/z-tradycja-w-przyszlosc/'],
      ['Zasady korzystania z terenu szkoły','/szkola/zasady-korzystania-z-terenu-szkoly/'],['Kalendarz roku szkolnego','/szkola/kalendarz-roku-szkolnego/']]],
    ['Rodzice','/rodzice/',[['Spotkania z Rodzicami','/rodzice/spotkania-z-rodzicami/'],['Formularze','/rodzice/formularze/'],
      ['Obiady i sklepik szkolny','/rodzice/obiady-i-sklepik-szkolny/'],['Świetlica','/swietlica/'],['Opieka zdrowotna','/rodzice/opieka-zdrowotna/'],
      ['Rada Rodziców','index.html'],['Przewodnik dla rodziców','/przewodnik-dla-rodzicow-2/'],
      ['Pomoc psychologiczno-pedagogiczna','/rodzice/pomoc-psychologiczno-pedagogiczna/'],['Dziennik elektroniczny','https://portal.librus.pl/szkola']]],
    ['Uczniowie','/uczniowie/',[['Akademia Zaruskiego - XIII Edycja','/uczniowie/akademia-zaruskiego-xiii-edycja/'],['Samorząd Uczniowski','/uczniowie/samorzad-uczniowski/'],
      ['Wolontariat','/uczniowie/wolontariat/'],['Ósmoklasiści','/osmoklasisci/'],['Doradztwo zawodowe','/uczniowie/doradztwo-zawodowe/'],
      ['Konkursy','/uczniowie/konkursy-szkolne/'],['Rzecznik praw ucznia','/rzecznik-praw-ucznia/'],['Moje prawa i obowiązki','/uczniowie/moje-prawa-i-obowiazki/'],
      ['Mam Pomysł!','/uczniowie/mam-pomysl/'],['Tu znajdziesz pomoc','/uczniowie/tu-znajdziesz-pomoc/'],['Karta Rowerowa','/uczniowie/karta-rowerowa/']]],
    ['Bezpieczeństwo','/bezpieczenstwo/'],['Kalendarz','/wydarzenia/'],['Kontakt','/kontakt/'],['BIP','/bip/']];
  var TABS = [['index.html','Rada Rodziców'],['o-radzie.html','O Radzie Rodziców'],['kontakt.html','Kontakt z Radą Rodziców'],
    ['dzialania.html','Działania Rady Rodziców'],['fundusze.html','Fundusze Rady Rodziców'],['dokumenty.html','Dokumenty Rady Rodziców']];
  function school(x){
    var own = x[1] === 'index.html';
    return '<a href="' + (x[1][0] === '/' ? 'https://zaruski.edu.pl' : '') + x[1] + '"' + (own ? ' class="current"' : '') + '>' + x[0] + '</a>';
  }
  function item(x){
    if (!x[2]) return '<li>' + school(x) + '</li>';
    return '<li class="has-sub">' + school(x) + '<button type="button" aria-expanded="false" aria-label="Rozwiń: ' + x[0] + '"></button><ul>' + x[2].map(item).join('') + '</ul></li>';
  }
  document.querySelector('header.school').innerHTML =
    '<div class="logos"><span class="logo-ph">logo szkoły</span><button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Otwórz menu">☰</button></div>' +
    '<nav id="menu" class="schoolnav" aria-label="Menu szkoły"><button class="close" type="button" aria-label="Zamknij menu">×</button><ul>' + SCHOOL.map(item).join('') + '</ul></nav>' +
    '<div class="banner"><h1>Rada Rodziców</h1><p>„Szkoła i rodzice - różne role, wspólny cel”</p></div>' +
    '<p class="crumbs">' + school(['Strona główna','/']) + ' › ' + school(['Rodzice','/rodzice/']) + ' › Rada Rodziców</p>';
  var here = location.pathname.split('/').pop() || 'index.html', after = false;
  document.querySelector('.side').innerHTML = TABS.map(function(t){
    var on = t[0] === here, html = '<a href="' + t[0] + '"' + (on ? ' aria-current="page"' : '') + (after ? ' class="after"' : '') + '>' + t[1] + '</a>';
    if (on) after = true;
    return html;
  }).join('');
  document.querySelector('footer').innerHTML = '<div><nav aria-label="Stopka">' + SCHOOL.map(school).join('') + '</nav><p><b>SZKOŁA PODSTAWOWA NR 53</b><br>im. Mariusza Zaruskiego<br>ul. Rudzka 6, 01-689 Warszawa</p></div>';
  var burger = document.querySelector('.burger'), nav = document.getElementById('menu'), subs = nav.querySelectorAll('.has-sub');
  function sub(li, open){ li.classList.toggle('open', open); li.querySelector('button').setAttribute('aria-expanded', open); }
  function drawer(open){
    if (open === nav.classList.contains('open')) return;
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
    subs.forEach(function(li){ sub(li, open && !!li.querySelector('.current')); });
    (open ? nav.querySelector('.close') : burger).focus();
  }
  burger.addEventListener('click', function(){ drawer(true); });
  nav.querySelector('.close').addEventListener('click', function(){ drawer(false); });
  subs.forEach(function(li){
    li.querySelector('button').addEventListener('click', function(){
      var open = !li.classList.contains('open');
      if (!nav.classList.contains('open')) subs.forEach(function(o){ sub(o, false); });
      sub(li, open);
    });
  });
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('open')) drawer(false); else subs.forEach(function(li){ sub(li, false); });
  });
  document.addEventListener('click', function(e){
    if (nav.contains(e.target) || burger.contains(e.target)) return;
    if (nav.classList.contains('open')) drawer(false); else subs.forEach(function(li){ sub(li, false); });
  });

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
