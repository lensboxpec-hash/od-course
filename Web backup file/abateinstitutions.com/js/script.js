

/*============================= Nav Bar Fixed Top Vanilla Java Script ========================*/ 
window.addEventListener('scroll', function(){ 
    var menubar = document.querySelector("#mainNav"); 
    menubar.classList.toggle("fixed-top", window.scrollY > 200);
}); 

/*============================= Back To Top Button Script ========================*/
var mybutton = document.getElementById("backTop");  
window.onscroll = function() {scrollFunction()}; 
function scrollFunction() {
  if (document.body.scrollTop > 120 || document.documentElement.scrollTop > 120) {
    mybutton.style.display = "flex";
  } else {
    mybutton.style.display = "none";
  }
}  
function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}


(function ($) {  
    // Main Header Nav links Active Class Genaretor
    $("#mainNav .navbar-nav li a").filter(function () {
        return this.href == location.href.replace(/#.*/, "");
    }).parents("li").addClass("active");
 
    // Hero Slider Activation Script
    $("#heroSlider").owlCarousel({
      items: 1,
      autoplay:true,
      autoplayTimeout: 4000,
      autoplayHoverPause: true, 
      smartSpeed: 550,
      responsiveClass: true,  
      autoplaySpeed: 3000, 
      loop: true,
      margin: 0,  
      autoplayHoverPause: true,
      nav: false,
      dots: true,  
      navText: [
        '<img src="images/icons/arrow-up.svg" alt="arrow-icon" class="img-fluid">',
        '<img src="images/icons/arrow-down.svg" alt="arrow-icon" class="img-fluid">'
      ]
    });
 
    // Service Slider Activaton Script (Homepage)
    $(".serviceCarousel").owlCarousel({ 
        autoplay:true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true, 
        smartSpeed: 550,
        responsiveClass: true,
        autoplayTimeout: 10000, 
        autoplaySpeed: 3000, 
        loop: false,
        margin: 10, 
        items: 3,  
        center: true,
        nav: false,
        dots: true, 
        responsiveClass: true, 
        responsive: { 
            0: { items: 1.16 } 
        } 
    });
    // Blog Carousel Activaton Script (Homepage)
    $(".blogCarousel").owlCarousel({
      items: 3,
      autoplay:true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true, 
      smartSpeed: 550,
      responsiveClass: true, 
      autoplaySpeed: 3000, 
      loop: false,
      margin: 15,  
      nav: true, 
      dots: false, 
      responsiveClass: true, 
      responsive: { 
          0: { items: 1 },
          576: { items: 2 },
          768: { items: 2 },
          992: { items: 3 },
          1200: { items: 3 },
          1400: { items: 3 }
      },
    });
    // Testimonial Slider Activaton Script (Homepage)
    $(".testimonialCarousel").owlCarousel({ 
        autoplay:true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true, 
        smartSpeed: 550,
        responsiveClass: true,
        autoplayTimeout: 10000, 
        autoplaySpeed: 3000, 
        loop: false,
        margin: 20, 
        items: 1, 
        nav: true,
        dots: false,   
    });
    
    
    

    // Testimonial Slider Activaton Script (Homepage)
    $(".testimonialCarouselVideo").owlCarousel({
      items: 3,
      autoplay:true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true, 
      smartSpeed: 550,
      responsiveClass: true,
      autoplayTimeout: 10000, 
      autoplaySpeed: 3000, 
      loop: false,
      margin: 20,  
      nav: true,
      dots: false, 
      responsiveClass: true, 
      responsive: { 
          0: { items: 1 },
          576: { items: 1 },
          768: { items: 2 },
          992: { items: 3 },
          1200: { items: 3 }
      } 
    });

    // Portfolio Slider Activaton Script (Homepage)
    $(".portfolioCarousel").owlCarousel({
      items: 3,
      autoplay:true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true, 
      smartSpeed: 550,
      responsiveClass: true,
      autoplayTimeout: 10000, 
      autoplaySpeed: 3000, 
      loop: false,
      margin: 20,  
      nav: false,
      dots: true, 
      responsiveClass: true, 
      responsive: { 
          0: { items: 1 },
          576: { items: 1 },
          768: { items: 2 },
          992: { items: 3 },
          1200: { items: 3 }
      } 
    });

  
})(jQuery);
if (window.innerWidth < 576 ) {
  $("#responsiveServiceCarousel").removeClass('row g-3 mt-2 justify-content-center');
  $("#responsiveServiceCarousel").addClass('owl-carousel mt-4');
  $("#responsiveServiceCarousel .res__cols").removeClass('col-xl-3 col-lg-4 col-md-6 col-sm-6 d-flex');
  $("#responsiveServiceCarousel .res__cols .service__card").removeClass('px-3 py-sm-4');
  $("#responsiveServiceCarousel .res__cols .service__card").addClass('');
  $("#responsiveServiceCarousel").owlCarousel({ 
      autoplay:true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true, 
      smartSpeed: 550,
      responsiveClass: true,
      autoplayTimeout: 10000, 
      autoplaySpeed: 3000, 
      loop: true,
      margin: 10, 
      items: 3,  
      center: true,
      nav: false,
      dots: true, 
      responsiveClass: true, 
      responsive: { 
          0: { items: 1 } 
      } 
  });
}
 

// Testimonial Nav Btns Height Set
let cardHeight = $(".testimonial__card").innerHeight();  
document.documentElement.style.setProperty('--cardHeight', `${cardHeight}px`);
 
 

/*=========== Why Work With Us ======================*/ 
// var player = document.getElementById('whyWorkVideo');
// var playerSrc = player.getAttribute('src'); 
// var whyWorkVideoModal = document.getElementById('whyWorkWithUsVideo');
// whyWorkVideoModal.addEventListener('hidden.bs.modal', function (event) {
//   player.setAttribute('src', '');
// });
// whyWorkVideoModal.addEventListener('show.bs.modal', function (event) {
//   player.setAttribute('src', playerSrc);
// });

/*=========== Why Work With Us ======================*/ 
// var player2 = document.getElementById('serviceVideo');
// var playerSrc2 = player.getAttribute('src'); 
// var ourServiceVideoModal = document.getElementById('ourServiceVideo');
// ourServiceVideoModal.addEventListener('hidden.bs.modal', function (event) {
//   player2.setAttribute('src', '');
// });
// ourServiceVideoModal.addEventListener('show.bs.modal', function (event) {
//   player2.setAttribute('src', playerSrc2);
// });