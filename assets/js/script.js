 var swiper = new Swiper(".mySwiper", {
    autoplay: {
        delay:5000,
        disableOnInteraction:true,
    },
    loop:true,
      pagination: {
        el: ".swiper-pagination",
        clickable:true,
      },
    });

//     var $grid = $('.row').isotope({
//     itemSelector: '.col-md-4',
//     layoutMode: 'fitRows'
// });

// $('.filter-links li').on('click', function () {
//     $('.filter-links li').removeClass('active');
//     $(this).addClass('active');

//     var filterValue = $(this).attr('data-filter');
//     $grid.isotope({ filter: filterValue });
// });

let navbar = document.querySelector(".navbar");
console.log(navbar.clientHeight);

window.addEventListener("scroll",() => {
  if(window.scrollY >= navbar.clientHeight) {
    navbar.classList.add("fixed-navbar");
  } else {
    navbar.classList.remove("fixed-navbar")
  }
})

