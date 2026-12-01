
// Seleccionamos el botón del menú y la navegación
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

// Menú desplegable para dispositivos móviles
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    // Actualizamos el estado del menú
    menuButton.setAttribute("aria-expanded", String(isOpen));

    // Cambiamos el icono del botón
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

    menuButton.textContent = isOpen ? "×" : "☰";
  });

  // Cerramos el menú al pulsar cualquier enlace
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");

      menuButton.textContent = "☰";
    });
  });
}
