'use strict'

$('.has-sub').on('click', function(e){
  e.preventDefault();
  $(this).parent().toggleClass('show');
});

$(document).on('click touchstart', function(e){
  e.stopPropagation();

  // closing nav sub menu of header when clicking outside of it
  if(window.matchMedia('(min-width: 992px)').matches) {
    var navTarg = $(e.target).closest('.header .nav-item').length;
    if(!navTarg) {
      $('.header .show').removeClass('show');
    }
  }
});

$('#headerMenu').on('click', function(e){
  e.preventDefault();
  $(this).closest('.header').toggleClass('show');
})
