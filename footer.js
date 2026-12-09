// footer.js — footer común del sitio.
// Uso en cada página:
//   <div id="footer-placeholder"></div>
//   <script src="footer.js"></script>
(function () {
  var destino = document.getElementById('footer-placeholder');
  if (!destino) return;
  destino.innerHTML = `
<footer class="flex flex-col md:flex-row items-start justify-between px-10 py-6 bg-white text-black">

  <!-- Contenedor logos -->
  <div class="w-full flex flex-col gap-8">

    <!-- Patrocinan -->
    <div class="w-full flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
      <span class="colaboran font-bold text-lg md:text-xl whitespace-nowrap">
        Patrocinan:
      </span>

      <div class="flex flex-wrap justify-center items-center gap-4 md:gap-6">
        <img src="img/logos/1. Junta de Comunidades de Castilla-La Mancha.PNG" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/Logo_Junta_Quijote.png" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/Logo Diputacion PNG.png" class="h-14 md:h-18 object-contain" loading="lazy">
        <img src="img/logos/Consorcio_color.jpg" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/2. Ayuntamiento.jpg" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/LOGO_COLOR_VISIO╠üN_Y_AUDICION_pastilla_CMYK.png" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/Logo masfarne 2023.JPG" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/4. Patronato.jpg" class="h-12 md:h-16 object-contain" loading="lazy">
      </div>
    </div>

    <!-- Colaboran -->
    <div class="w-full flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
      <span class="colaboran font-bold text-lg md:text-xl whitespace-nowrap">
        Colaboran:
      </span>

      <div class="flex flex-wrap justify-center items-center gap-4 md:gap-6">
        <img src="img/logos/1. UCLM.jpg" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/mupa def.jpg" class="h-12 md:h-16 object-contain" loading="lazy">
        <img src="img/logos/3. SERcuenca.jpg" class="h-10 md:h-14 object-contain" loading="lazy">
        <img src="img/logos/Logo_TV.jpg" class="h-10 md:h-14 object-contain" loading="lazy">
        <img src="img/logos/Logo_Toro.jpg" class="h-10 md:h-14 object-contain" loading="lazy">
        <img src="img/logos/Logo_Graficas.jpg" class="h-10 md:h-14 object-contain" loading="lazy">
      </div>
    </div>

  </div>

</footer>
  `;
})();
