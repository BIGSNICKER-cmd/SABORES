/* Sabores - página «Calificaciones y contacto»
   Responsable: Abel Balza (rama abel-calificaciones)
   Incluye: menú móvil, sistema de calificación del 1 al 10 y formulario de contacto. */
(function () {
  'use strict';

  /* ========== 1. Menú móvil ========== */
  var botonMenu = document.getElementById('botonMenu');
  var menu = document.getElementById('menuPrincipal');

  function cerrarMenu() {
    menu.classList.remove('abierto');
    botonMenu.setAttribute('aria-expanded', 'false');
  }

  botonMenu.addEventListener('click', function () {
    var abierto = menu.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', String(abierto));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) {
      cerrarMenu();
      botonMenu.focus();
    }
  });

  /* ========== 2. Sistema de calificación 1 al 10 ========== */
  var CLAVE = 'sabores_calificaciones';

  function leerVotos() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE)) || {};
    } catch (error) {
      return {};
    }
  }

  function guardarVotos(votos) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(votos));
      return true;
    } catch (error) {
      return false;
    }
  }

  function textoPromedio(lista) {
    if (!lista || lista.length === 0) {
      return 'Aún no hay votos de visitantes.';
    }
    var suma = lista.reduce(function (a, b) { return a + b; }, 0);
    var promedio = (suma / lista.length).toFixed(1);
    var palabra = lista.length === 1 ? 'voto' : 'votos';
    return 'Promedio de visitantes: ' + promedio + '/10 (' + lista.length + ' ' + palabra + ')';
  }

  function iniciarTarjeta(tarjeta) {
    var id = tarjeta.dataset.id;
    var escala = tarjeta.querySelector('.escala');
    var promedio = tarjeta.querySelector('.promedio');
    var mensaje = tarjeta.querySelector('.mensaje');
    var botonGuardar = tarjeta.querySelector('.guardar');
    var elegida = 0;

    // Crear los 10 botones (1 al 10)
    for (var n = 1; n <= 10; n++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = n;
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', 'Calificar con ' + n + ' de 10');
      b.dataset.valor = n;
      escala.appendChild(b);
    }

    promedio.textContent = textoPromedio(leerVotos()[id]);

    escala.addEventListener('click', function (e) {
      var boton = e.target.closest('button');
      if (!boton) { return; }
      elegida = Number(boton.dataset.valor);
      escala.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-pressed', String(x === boton));
      });
      mensaje.textContent = '';
      mensaje.classList.remove('mal');
    });

    botonGuardar.addEventListener('click', function () {
      if (elegida === 0) {
        mensaje.textContent = 'Elige un número del 1 al 10 antes de guardar.';
        mensaje.classList.add('mal');
        return;
      }
      var votos = leerVotos();
      if (!votos[id]) { votos[id] = []; }
      votos[id].push(elegida);

      if (guardarVotos(votos)) {
        promedio.textContent = textoPromedio(votos[id]);
        mensaje.textContent = 'Guardaste tu calificación: ' + elegida + '/10.';
        mensaje.classList.remove('mal');
        elegida = 0;
        escala.querySelectorAll('button').forEach(function (x) {
          x.setAttribute('aria-pressed', 'false');
        });
      } else {
        mensaje.textContent = 'No se pudo guardar el voto en este navegador.';
        mensaje.classList.add('mal');
      }
    });
  }

  document.querySelectorAll('.tarjeta[data-id]').forEach(iniciarTarjeta);

  /* ========== 3. Formulario de contacto ========== */
  var form = document.getElementById('formContacto');
  var campoMensaje = document.getElementById('mensaje');
  var contador = document.getElementById('contador');
  var confirmacion = document.getElementById('confirmacion');

  campoMensaje.addEventListener('input', function () {
    contador.textContent = campoMensaje.value.length + ' de 300 caracteres';
  });

  function marcarError(campo, texto) {
    var error = document.getElementById('error-' + campo.id);
    error.textContent = texto;
    if (texto) {
      campo.setAttribute('aria-invalid', 'true');
    } else {
      campo.removeAttribute('aria-invalid');
    }
    return texto === '';
  }

  function validarNombre() {
    var campo = form.nombre;
    var valor = campo.value.trim();
    if (valor === '') { return marcarError(campo, 'Escribe tu nombre.'); }
    if (valor.length < 3) { return marcarError(campo, 'El nombre debe tener al menos 3 letras.'); }
    return marcarError(campo, '');
  }

  function validarCorreo() {
    var campo = form.correo;
    var valor = campo.value.trim();
    var patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (valor === '') { return marcarError(campo, 'Escribe tu correo electrónico.'); }
    if (!patron.test(valor)) { return marcarError(campo, 'Escribe un correo válido, por ejemplo nombre@correo.com.'); }
    return marcarError(campo, '');
  }

  function validarAsunto() {
    var campo = form.asunto;
    if (campo.value === '') { return marcarError(campo, 'Selecciona un asunto.'); }
    return marcarError(campo, '');
  }

  function validarMensaje() {
    var campo = form.mensaje;
    var valor = campo.value.trim();
    if (valor === '') { return marcarError(campo, 'Escribe tu mensaje.'); }
    if (valor.length < 10) { return marcarError(campo, 'El mensaje debe tener al menos 10 caracteres.'); }
    return marcarError(campo, '');
  }

  form.nombre.addEventListener('blur', validarNombre);
  form.correo.addEventListener('blur', validarCorreo);
  form.asunto.addEventListener('change', validarAsunto);
  form.mensaje.addEventListener('blur', validarMensaje);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    confirmacion.textContent = '';

    var validos = [validarNombre(), validarCorreo(), validarAsunto(), validarMensaje()];
    var primerError = form.querySelector('[aria-invalid="true"]');

    if (primerError) {
      primerError.focus();
      return;
    }

    // Aquí no hay servidor: se muestra la confirmación en pantalla.
    confirmacion.textContent = '¡Gracias, ' + form.nombre.value.trim() + '! Recibimos tu mensaje y te responderemos al correo indicado.';
    form.reset();
    contador.textContent = '0 de 300 caracteres';
  });
}());
