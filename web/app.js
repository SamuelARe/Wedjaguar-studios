(() => {
  const $ = (s) => document.querySelector(s);
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
  const NEGRO = '#000';
  const AMARILLO = '#ffc928';
  const AMBAR = '#e29500';

  // Ruido estable: la misma piel en cada visita y tamaño.
  const azar = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };

  /* ---------- Piel de jaguar pixelada ---------- */
  // # negro, o ámbar
  const MANCHAS = [
    ['.###..', '##o###', '#ooo.#', '.oooo#', '##oo..', '.##.##'],
    ['..###.', '##oo##', '#oooo.', '#ooo.#', '..o.##', '.###..'],
    ['##.##.', '#ooo##', '.oooo#', '#oooo#', '##.o..', '..###.'],
    ['.##..', '##o##', '.oo.#', '#o.##', '###..'],
    ['.##', '###', '##.'],
  ];

  function piel(lienzo, disolver) {
    const ctx = lienzo.getContext('2d');
    let celdas = [];
    let lado = 10;
    let cuadro = 0;

    function preparar() {
      const { width: w, height: h } = lienzo.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      lienzo.width = Math.round(w * dpr);
      lienzo.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lado = w < 500 ? 9 : 12;
      celdas = [];
      const paso = 8;
      for (let fila = -1; fila * paso * lado < h; fila++) {
        for (let col = -1; col * paso * lado < w; col++) {
          const r = azar(col + 3, fila + 7);
          const mancha = MANCHAS[Math.floor(r * MANCHAS.length)];
          const ox = col * paso + (fila % 2 ? 4 : 0) + Math.round(azar(fila, col) * 2);
          const oy = fila * paso + Math.round(azar(col, fila + 20) * 2);
          mancha.forEach((linea, j) => [...linea].forEach((c, i) => {
            if (c === '.') return;
            const x = (ox + i) * lado;
            const y = (oy + j) * lado;
            const borde = disolver === 'arriba' ? y / (h * 0.3) : x / (w * 0.42);
            if (azar(x + 1, y + 2) > borde * 1.1) return;
            const lejos = Math.hypot(x - w / 2, y - h / 2) / Math.hypot(w / 2, h / 2);
            celdas.push({ x, y, color: c === '#' ? NEGRO : AMBAR, espera: lejos * 0.75 + azar(y, x) * 0.25 });
          }));
        }
      }
    }

    function pintar(escala) {
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      for (const c of celdas) {
        const s = escala(c.espera) * lado;
        if (s <= 0) continue;
        ctx.fillStyle = c.color;
        ctx.fillRect(c.x + (lado - s) / 2, c.y + (lado - s) / 2, s, s);
      }
    }

    function animar(duracion, escala) {
      cancelAnimationFrame(cuadro);
      if (sinMovimiento.matches) return pintar(() => 1);
      let inicio;
      const seguir = (ahora) => {
        inicio ??= ahora;
        const t = (ahora - inicio) / duracion;
        if (t >= 1) return pintar(() => 1);
        pintar((espera) => escala(t, espera));
        cuadro = requestAnimationFrame(seguir);
      };
      cuadro = requestAnimationFrame(seguir);
    }

    preparar();
    let ancho = lienzo.clientWidth;
    let alto = lienzo.clientHeight;
    new ResizeObserver(() => {
      if (lienzo.clientWidth === ancho && lienzo.clientHeight === alto) return;
      ancho = lienzo.clientWidth;
      alto = lienzo.clientHeight;
      cancelAnimationFrame(cuadro);
      preparar();
      pintar(() => 1);
    }).observe(lienzo);

    const limitar = (v) => Math.min(1, Math.max(0, v));
    return {
      fija: () => pintar(() => 1),
      aparecer: () => animar(1500, (t, e) => 1 - (1 - limitar((t - e * 0.7) / 0.3)) ** 3),
      // Una onda sale del teléfono cada vez que cambia la página.
      onda: () => animar(1000, (t, e) => 1 - 0.65 * Math.sin(Math.PI * limitar((t - e * 0.65) / 0.35))),
    };
  }

  const vertical = matchMedia('(max-width: 48rem)').matches;
  const fondo = piel($('.vitrina__piel'), vertical ? 'arriba' : 'izquierda');
  piel($('.cierre__piel'), vertical ? 'arriba' : 'izquierda').fija();

  /* ---------- El teléfono construye cada página por bloques ---------- */
  const imagen = $('#demo');
  const bloques = $('#bloques');
  const trazo = bloques.getContext('2d');
  const botones = [...document.querySelectorAll('[data-demo]')];
  // Medidas enteras: con decimales se verían rayas entre los bloques.
  const LADO = 36;
  const COLUMNAS = 15;
  const FILAS = 28;
  const imagenes = {};
  let turno = 0;
  let cuadroTelefono = 0;

  const cargar = (nombre) => (imagenes[nombre] ??= (async () => {
    const i = new Image();
    i.src = `web/img/${nombre}.webp`;
    await i.decode();
    return i;
  })());

  function tapar() {
    trazo.fillStyle = NEGRO;
    trazo.fillRect(0, 0, bloques.width, bloques.height);
  }

  // Destapa por bloques la imagen que ya está debajo, partiendo de la anterior o de negro.
  function construir(anterior) {
    cancelAnimationFrame(cuadroTelefono);
    const inicio = performance.now();
    const seguir = (ahora) => {
      const t = (ahora - inicio) / 1300;
      trazo.clearRect(0, 0, bloques.width, bloques.height);
      if (t >= 1) return;
      for (let f = 0; f < FILAS; f++) {
        for (let c = 0; c < COLUMNAS; c++) {
          const espera = (1 - f / FILAS) * 0.5 + azar(c + 1, f + 1) * 0.3;
          const p = (t - espera) / 0.2;
          const x = c * LADO;
          const y = f * LADO;
          if (p >= 1) continue;
          if (p <= 0 && anterior) trazo.drawImage(anterior, x, y, LADO, LADO, x, y, LADO, LADO);
          else {
            trazo.fillStyle = p > 0 && azar(f, c) > 0.25 ? AMARILLO : NEGRO;
            trazo.fillRect(x, y, LADO, LADO);
          }
        }
      }
      cuadroTelefono = requestAnimationFrame(seguir);
    };
    seguir(inicio);
  }

  async function mostrar(boton) {
    const mio = ++turno;
    const [vieja, nueva] = await Promise.all([
      cargar(botones.find((b) => b.getAttribute('aria-pressed') === 'true').dataset.demo),
      cargar(boton.dataset.demo),
    ]);
    if (mio !== turno) return;
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
    if (!sinMovimiento.matches) {
      construir(vieja);
      fondo.onda();
    }
    imagen.src = nueva.src;
    imagen.alt = boton.dataset.alt;
  }

  // Una sola vuelta automática; se detiene al elegir o al salir de la portada.
  let automatico = 0;
  const detener = () => clearTimeout(automatico);
  botones.forEach((b) => b.addEventListener('click', () => {
    detener();
    mostrar(b).catch(() => {});
  }));
  const siguiente = (n) => {
    automatico = setTimeout(async () => {
      if (document.hidden || scrollY > innerHeight * 1.5) return siguiente(n);
      try { await mostrar(botones[n % botones.length]); } catch { return; }
      if (n < botones.length) siguiente(n + 1);
    }, 3600);
  };

  if (sinMovimiento.matches) fondo.fija();
  else {
    tapar();
    fondo.aparecer();
    cargar('dulce-capa').catch(() => {}).then(() => construir(null));
    siguiente(1);
  }

  // En la portada ya hay un botón de WhatsApp y el flotante taparía el selector.
  new IntersectionObserver(([e]) => {
    $('.flotante').hidden = e.isIntersecting;
  }, { threshold: 0.35 }).observe($('.portada'));

  /* ---------- Ventanas ---------- */
  const WA = 'https://wa.me/573145547716?text=';
  const PLANES = {
    1: { titulo: 'Página web básica', precio: '$400.000', demo: 'dulce-capa', texto: 'Una página clara y sencilla para que tu negocio tenga presencia en internet.' },
    2: { titulo: 'Página web moderna', precio: '$600.000', demo: 'cancha-urbana', texto: 'Diseño moderno y cuidado, con una imagen actual que se ve bien en cualquier pantalla.' },
    3: { titulo: 'Página web profesional', precio: '$800.000', demo: 'entutienda', texto: 'Diseño profesional hecho a la medida de tu marca, listo para vender.' },
    app: { titulo: 'Una app para tu empresa', demo: 'sportfit', texto: 'Funciona en Android y iPhone. El valor depende de lo que necesite tu app, así que escríbenos y te cotizamos.' },
  };
  document.querySelectorAll('[data-plan]').forEach((b) => b.addEventListener('click', () => {
    const clave = b.dataset.plan;
    const p = PLANES[clave];
    $('#plan-titulo').textContent = p.titulo;
    $('#plan-precio').textContent = p.precio ? `${p.precio} COP` : 'Consulta el valor';
    $('#plan-texto').textContent = p.texto;
    $('#plan-imagen').src = `web/img/${p.demo}.webp`;
    $('#plan-imagen').alt = `Ejemplo: ${p.titulo}`;
    $('#plan-pedir').href = WA + encodeURIComponent(p.precio
      ? `Hola WedJaguar Studios, quiero el Plan ${clave} (${p.titulo}) por ${p.precio}`
      : 'Hola WedJaguar Studios, quiero información sobre una app para mi empresa');
    $('#ventana-plan').showModal();
  }));
  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => {
    const r = d.getBoundingClientRect();
    const fuera = e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
    if (fuera || e.target.closest('[data-cerrar]')) d.close();
  }));

  /* ---------- App instalable ---------- */
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  const instalar = $('#instalar');
  let peticion = null;
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    peticion = e;
    instalar.hidden = false;
  });
  instalar.addEventListener('click', async () => {
    if (!peticion) return;
    peticion.prompt();
    await peticion.userChoice;
    peticion = null;
    instalar.hidden = true;
  });
  addEventListener('appinstalled', () => { instalar.hidden = true; });
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const instalada = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  $('#instalar-ios').hidden = !ios || instalada;
  $('#instalar-ios').addEventListener('click', () => $('#ventana-ios').showModal());
})();
