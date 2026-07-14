/* ============================================================
   CLOUDCAITBA — JavaScript de las páginas públicas
   Menú móvil, mostrar/ocultar contraseña y validación de
   formularios accesible. Sin dependencias externas.
   ============================================================ */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     Menú de navegación en móvil
     La etiqueta del botón es fija ("Menú"); el estado se
     comunica solo con aria-expanded.
     ------------------------------------------------------------ */
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.getElementById('menu-principal');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  /* ------------------------------------------------------------
     Mostrar / ocultar contraseña (login)
     Etiqueta fija; el estado lo comunica aria-pressed.
     ------------------------------------------------------------ */
  var togglePassword = document.getElementById('toggle-password');

  if (togglePassword) {
    var passwordInput = document.getElementById('l-password');
    var iconEye = togglePassword.querySelector('.ico-eye');
    var iconEyeOff = togglePassword.querySelector('.ico-eye-off');

    togglePassword.addEventListener('click', function () {
      var show = passwordInput.type === 'password';
      passwordInput.type = show ? 'text' : 'password';
      togglePassword.setAttribute('aria-pressed', String(show));
      iconEye.style.display = show ? 'none' : '';
      iconEyeOff.style.display = show ? '' : 'none';
      passwordInput.focus();
    });
  }

  /* ------------------------------------------------------------
     Validación de formularios (accesible)
     Marca el bloque .field con .has-error, establece
     aria-invalid en el campo y lo asocia a su mensaje de
     error mediante aria-describedby.
     ------------------------------------------------------------ */
  function errorId(input) {
    return (input.id || input.name) + '-error';
  }

  function prepararErrores(form) {
    form.querySelectorAll('.field').forEach(function (field) {
      var input = field.querySelector('input, select, textarea');
      var msg = field.querySelector('.error-msg');
      if (input && msg && !msg.id) {
        msg.id = errorId(input);
      }
    });
  }

  function validateForm(form) {
    var firstInvalid = null;
    var fields = form.querySelectorAll('input[required], select[required], textarea[required]');

    fields.forEach(function (input) {
      var wrapper = input.closest('.field');
      var valid = input.checkValidity();

      if (wrapper) {
        wrapper.classList.toggle('has-error', !valid);
      }
      if (valid) {
        input.removeAttribute('aria-invalid');
        input.removeAttribute('aria-describedby');
      } else {
        input.setAttribute('aria-invalid', 'true');
        var msg = wrapper && wrapper.querySelector('.error-msg');
        if (msg) { input.setAttribute('aria-describedby', msg.id); }
        if (!firstInvalid) { firstInvalid = input; }
      }
    });

    return firstInvalid;
  }

  function clearErrorOnInput(form) {
    form.addEventListener('input', function (event) {
      var wrapper = event.target.closest('.field');
      if (wrapper && event.target.checkValidity()) {
        wrapper.classList.remove('has-error');
        event.target.removeAttribute('aria-invalid');
        event.target.removeAttribute('aria-describedby');
      }
    });
  }

  /* ------------------------------------------------------------
     Formulario de contacto
     NOTA (prototipo): el envío se simula. En producción debe
     enviarse al endpoint correspondiente del back-end. La
     confirmación es un estado persistente en el lugar del
     formulario (no un aviso temporal).
     ------------------------------------------------------------ */
  var formContacto = document.getElementById('form-contacto');
  var exitoContacto = document.getElementById('form-exito');
  var btnOtroMensaje = document.getElementById('btn-otro-mensaje');

  if (formContacto) {
    prepararErrores(formContacto);
    clearErrorOnInput(formContacto);

    formContacto.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = validateForm(formContacto);
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      formContacto.reset();
      formContacto.hidden = true;
      exitoContacto.classList.add('is-visible');
      exitoContacto.focus();
    });

    if (btnOtroMensaje) {
      btnOtroMensaje.addEventListener('click', function () {
        exitoContacto.classList.remove('is-visible');
        formContacto.hidden = false;
        formContacto.querySelector('input, select, textarea').focus();
      });
    }
  }

  /* ------------------------------------------------------------
     Formulario de recuperación de contraseña
     NOTA (prototipo): el envío se simula; en producción llama
     al endpoint de recuperación del back-end.
     ------------------------------------------------------------ */
  var formRecuperar = document.getElementById('form-recuperar');

  if (formRecuperar) {
    var exitoRecuperar = document.getElementById('form-exito');
    prepararErrores(formRecuperar);
    clearErrorOnInput(formRecuperar);

    formRecuperar.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = validateForm(formRecuperar);
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      formRecuperar.hidden = true;
      exitoRecuperar.classList.add('is-visible');
      exitoRecuperar.focus();
    });
  }

  /* ------------------------------------------------------------
     Formulario de login
     NOTA (prototipo): no hay autenticación real; si los campos
     están rellenos, se navega al panel de ejemplo.
     ------------------------------------------------------------ */
  var formLogin = document.getElementById('form-login');

  if (formLogin) {
    prepararErrores(formLogin);
    clearErrorOnInput(formLogin);
    formLogin.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = validateForm(formLogin);
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      window.location.href = 'accesos.html';
    });
  }
})();
