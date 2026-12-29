(function(){
  var PAGES = [
    ['wplaty.html','Wpłaty i 1,5%'],['na-co.html','Na co idą pieniądze'],['dofinansowanie.html','Dofinansowanie'],
    ['kontakt.html','Masz sprawę?'],['dzialania.html','Co robimy'],['o-radzie.html','O Radzie']
  ];
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelector('header.top').innerHTML = '<div class="wrap"><a href="index.html"><img src="assets/logo-rr.png" alt="Rada Rodziców przy SP nr 53 - strona główna"></a>' +
    '<button class="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button><nav id="menu" aria-label="Menu główne">' +
    PAGES.map(function(p){ return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : '') + '>' + p[1] + '</a>'; }).join('') + '</nav></div>';
  document.querySelector('footer').innerHTML = '<div class="wrap"><span>Rada Rodziców przy SP nr 53 im. Mariusza Zaruskiego, ul. Rudzka 6, 01-689 Warszawa</span>' +
    '<span><a href="mailto:sp53zaruski@gmail.com">sp53zaruski@gmail.com</a> · <a href="https://zaruski.edu.pl/">strona szkoły</a></span></div>';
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
