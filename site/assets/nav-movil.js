/* Menú móvil compartido — Host to Host
   Construye el botón y la capa a partir del <ul class="nav-links"> que ya
   existe en cada página, para no duplicar marcado en las 10 plantillas.
   Si este archivo no carga, la navegación queda como estaba: el logo y la
   píldora de "Reserva tu 1:1". */
(function () {
  var nav = document.querySelector('.nav');
  var lista = nav && nav.querySelector('.nav-links');
  if (!lista) return;

  var enlaces = [].slice.call(lista.querySelectorAll('a'));
  if (enlaces.length < 2) return;

  // La píldora se queda a la vista en la barra, aunque deje de ser el último <li>
  var pildora = lista.querySelector('.nav-cta');
  if (pildora && pildora.parentElement) pildora.parentElement.className += ' nav-li-cta';

  // ── la capa ──
  var capa = document.createElement('div');
  capa.className = 'nav-menu';
  capa.id = 'nav-menu';
  if (nav.classList.contains('nav--dark')) capa.setAttribute('data-dark', '1');

  enlaces.forEach(function (a) {
    var copia = document.createElement('a');
    copia.href = a.getAttribute('href');
    copia.textContent = a.textContent.trim();
    if (a.classList.contains('nav-cta')) copia.className = 'nav-menu-cta';
    if (a.getAttribute('aria-current')) copia.setAttribute('aria-current', a.getAttribute('aria-current'));
    capa.appendChild(copia);
  });
  document.body.appendChild(capa);

  // ── el botón ──
  var li = document.createElement('li');
  li.className = 'nav-toggle-li';
  var boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'nav-toggle';
  boton.setAttribute('aria-expanded', 'false');
  boton.setAttribute('aria-controls', 'nav-menu');
  boton.setAttribute('aria-label', 'Abrir el menú');
  boton.innerHTML = '<span class="nav-toggle-bars"><span></span></span>';
  li.appendChild(boton);
  lista.appendChild(li);

  function poner(abierto) {
    boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    boton.setAttribute('aria-label', abierto ? 'Cerrar el menú' : 'Abrir el menú');
    capa.classList.toggle('open', abierto);
    document.body.classList.toggle('nav-open', abierto);
    // Lenis bloquea el scroll por su cuenta cuando está activo
    if (window.lenis) { abierto ? window.lenis.stop() : window.lenis.start(); }
  }

  boton.addEventListener('click', function () {
    poner(boton.getAttribute('aria-expanded') !== 'true');
  });
  capa.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') poner(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
      poner(false);
      boton.focus();
    }
  });
  // Si gira el teléfono o se agranda la ventana, el menú no puede quedarse
  // abierto. 1000px es el ancho en que vuelve la barra completa (brand.css).
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1000 && boton.getAttribute('aria-expanded') === 'true') poner(false);
  });
})();
