/* =====================================================
   SCRIPT · Portfolio Sofía Gómez
   -----------------------------------------------------
   Funciones:
   1. Cabecera que cambia al hacer scroll
   2. Menú móvil
   3. Imágenes que faltan (muestra un recuadro de color)
   4. Filtros de proyectos
   5. Visor de imágenes (lightbox)
   6. Aparición de elementos al hacer scroll
   7. Formulario de contacto
   8. Año automático en el pie
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Cabecera que cambia al hacer scroll ---------- */
  const cabecera = document.getElementById("cabecera");

  function actualizarCabecera() {
    if (window.scrollY > 60) {
      cabecera.classList.add("cabecera--solida");
    } else {
      cabecera.classList.remove("cabecera--solida");
    }
  }
  actualizarCabecera();
  window.addEventListener("scroll", actualizarCabecera);


  /* ---------- 2. Menú móvil ---------- */
  const menuBoton = document.getElementById("menuBoton");
  const menu = document.getElementById("menu");

  menuBoton.addEventListener("click", function () {
    const abierto = menu.classList.toggle("abierto");
    menuBoton.classList.toggle("abierto", abierto);
    menuBoton.setAttribute("aria-expanded", abierto);
    // En móvil, con el menú abierto la cabecera se ve sólida
    if (abierto) cabecera.classList.add("cabecera--solida");
    else actualizarCabecera();
  });

  // Cierra el menú al pulsar un enlace
  menu.querySelectorAll("a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
      menu.classList.remove("abierto");
      menuBoton.classList.remove("abierto");
      menuBoton.setAttribute("aria-expanded", "false");
    });
  });


  /* ---------- 3. Imágenes que faltan ----------
     Si una imagen no existe, su marco muestra un color en lugar de un icono roto. */
  document.querySelectorAll(".marco-imagen img").forEach(function (img) {
    function marcarSinImagen() {
      img.parentElement.classList.add("sin-imagen");
    }
    img.addEventListener("error", marcarSinImagen);
    // Por si el error ya ocurrió antes de que cargara este script
    if (img.complete && img.naturalWidth === 0) marcarSinImagen();
  });


  /* ---------- 4. Filtros de proyectos ---------- */
  const botonesFiltro = document.querySelectorAll(".filtro");
  const proyectos = document.querySelectorAll(".proyecto");

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
      const filtro = boton.dataset.filtro;

      botonesFiltro.forEach(function (b) { b.classList.remove("activo"); });
      boton.classList.add("activo");

      proyectos.forEach(function (proyecto) {
        const coincide = filtro === "todos" || proyecto.dataset.categoria === filtro;
        proyecto.classList.toggle("oculto", !coincide);
      });
    });
  });


  /* ---------- 5. Visor de imágenes (lightbox) ---------- */
  const visor = document.getElementById("visor");
  const visorImagen = document.getElementById("visorImagen");
  const visorTexto = document.getElementById("visorTexto");
  const visorCerrar = document.getElementById("visorCerrar");

  function abrirVisor(proyecto) {
    const img = proyecto.querySelector("img");
    const titulo = proyecto.querySelector("h3");
    // Si la imagen no existe, no abrimos el visor
    if (proyecto.querySelector(".sin-imagen")) return;

    visorImagen.src = img.src;
    visorImagen.alt = img.alt;
    visorTexto.textContent = titulo ? titulo.textContent : "";
    visor.classList.add("abierto");
    visor.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function cerrarVisor() {
    visor.classList.remove("abierto");
    visor.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Delegación de eventos: funciona también con proyectos que añadas después
  document.getElementById("proyectos-rejilla").addEventListener("click", function (e) {
    const proyecto = e.target.closest(".proyecto");
    if (proyecto) abrirVisor(proyecto);
  });

  visorCerrar.addEventListener("click", cerrarVisor);
  visor.addEventListener("click", function (e) {
    if (e.target === visor) cerrarVisor();   // clic fuera de la imagen
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") cerrarVisor();
  });


  /* ---------- 6. Aparición al hacer scroll ----------
     Para animar otro elemento, añádele la clase "revelar" en el HTML. */
  const selectoresAnimados = ".seccion__titulo, .sobre-mi > *, .proyecto, .servicio, .contacto > *";
  const elementos = document.querySelectorAll(selectoresAnimados);
  elementos.forEach(function (el) { el.classList.add("revelar"); });

  if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    elementos.forEach(function (el) { observador.observe(el); });
  } else {
    // Navegadores muy antiguos: se muestra todo directamente
    elementos.forEach(function (el) { el.classList.add("visible"); });
  }


  /* ---------- 7. Formulario de contacto ----------
     Abre el programa de correo del visitante con el mensaje ya escrito.
     El email de destino se cambia en el HTML (atributo data-email del formulario). */
  const formulario = document.getElementById("formulario");
  const aviso = document.getElementById("formularioAviso");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = formulario.nombre.value.trim();
    const email = formulario.email.value.trim();
    const mensaje = formulario.mensaje.value.trim();

    if (!nombre || !email || !mensaje) {
      aviso.textContent = "Por favor, rellena todos los campos.";
      return;
    }

    const destino = formulario.dataset.email;
    const asunto = encodeURIComponent("Contacto desde la web de " + nombre);
    const cuerpo = encodeURIComponent(
      mensaje + "\n\n— " + nombre + " (" + email + ")"
    );

    window.location.href = "mailto:" + destino + "?subject=" + asunto + "&body=" + cuerpo;
    aviso.textContent = "¡Gracias, " + nombre + "! Se abrirá tu programa de correo para enviar el mensaje.";
    formulario.reset();
  });


  /* ---------- 8. Año automático en el pie ---------- */
  document.getElementById("anio").textContent = new Date().getFullYear();

});
