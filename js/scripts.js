(function () {
  "use strict";

  var botonMenu = document.getElementById("menu-boton");
  var menu = document.getElementById("menu-principal");

  function alternarMenu() {
    var abierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  }

  if (botonMenu && menu) {
    botonMenu.addEventListener("click", alternarMenu);

    menu.querySelectorAll("a").forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        menu.classList.remove("abierto");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  var pista = document.getElementById("carrusel-pista");
  var botonAnterior = document.getElementById("carrusel-anterior");
  var botonSiguiente = document.getElementById("carrusel-siguiente");
  var contenedorPuntos = document.getElementById("carrusel-puntos");
  var indiceActual = 0;
  var totalItems = 0;

  function inicializarCarrusel() {
    if (!pista) {
      return;
    }

    var items = pista.children;
    totalItems = items.length;
    if (totalItems === 0) {
      return;
    }

    for (var i = 0; i < totalItems; i++) {
      var punto = document.createElement("span");
      punto.className = "punto";
      if (i === 0) {
        punto.classList.add("activo");
      }
      punto.addEventListener("click", function () {
        indiceActual = parseInt(this.getAttribute("data-indice"), 10);
        actualizarCarrusel();
      });
      punto.setAttribute("data-indice", String(i));
      contenedorPuntos.appendChild(punto);
    }

    botonAnterior.addEventListener("click", function () {
      indiceActual = (indiceActual - 1 + totalItems) % totalItems;
      actualizarCarrusel();
    });

    botonSiguiente.addEventListener("click", function () {
      indiceActual = (indiceActual + 1) % totalItems;
      actualizarCarrusel();
    });

    setInterval(function () {
      indiceActual = (indiceActual + 1) % totalItems;
      actualizarCarrusel();
    }, 6000);
  }

  function actualizarCarrusel() {
    if (!pista || totalItems === 0) {
      return;
    }

    pista.style.transform = "translateX(-" + indiceActual * 100 + "%)";

    var puntos = contenedorPuntos.children;
    for (var i = 0; i < puntos.length; i++) {
      if (i === indiceActual) {
        puntos[i].classList.add("activo");
      } else {
        puntos[i].classList.remove("activo");
      }
    }
  }

  inicializarCarrusel();
})();
