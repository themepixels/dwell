'use strict'


// for mobile only
$('.menu-link').on('click', function(e){
  e.preventDefault();
  $('.header-menu-group').toggleClass('show');
});

$('.header-nav .has-sub').on('click', function(e){
  e.preventDefault();
  $(this).toggleClass('active');
  $(this).parent().toggleClass('show');
});

$(document).on('click touchstart', function(e){
  e.stopPropagation();

  // Close header sub menu
  var headMenu = $(e.target).closest('.nav-item.show').length;
  if(!headMenu) {
    $('.header-nav .nav-item').removeClass('show');
  }

});
