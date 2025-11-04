$(document).ready(function() {
    // Desplazamiento suave al hacer clic en los enlaces del menú
    $('a.nav-link').on('click', function(e) {
      e.preventDefault();
      const destino = $(this).attr('href');
      const seccion = $(destino);
      if (seccion.length) {
        $('html, body').animate({
          scrollTop: seccion.offset().top
        }, 600); // duración en milisegundos
      }
    });
  
    // Modo oscuro con botón
    $('#toggleMode').on('click', function() {
      $('body').toggleClass('dark-mode');
    });
  });

  $('.carousel .carousel-item').each(function(){
    var next = $(this).next();
    if (!next.length) next = $(this).siblings(':first');
    next.children(':first-child').clone().appendTo($(this));
  
    for (var i=0;i<1;i++){ // número de cards a mostrar extra
      next=next.next();
      if (!next.length) next = $(this).siblings(':first');
      next.children(':first-child').clone().appendTo($(this));
    }
  });
  