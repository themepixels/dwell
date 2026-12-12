'use strict'

const propMenu = new PerfectScrollbar('#dwPropertyBody', {
  suppressScrollX: true
});

// Seach property
$('.dw-property-search .form-control').on('focusin focusout', function(e){
  $(this).parent().toggleClass('onfocus');
});

// Switch Customer
$('#dwSwitchCustomer').on('click', function(e){
  e.preventDefault();
  $('#dwProperty').addClass('show-customer');
});

// Back from switch customer
$('#dwBackCustomer').on('click', function(e){
  e.preventDefault();
  $('#dwProperty').removeClass('show-customer');
});

// Construct property logo
function displayPropertyLogo() {
  $('#dwPropertyLogo').html('');
  $('#dwExtraProperty .dropdown-menu').html('');

  $('#dwPropertySelected li').each(function(index){
    var pi = $(this).find('.media-body h6').html();
    var pn = $(this).find('.media-body h6 span:first-child').text();
    var pnLabel = (pn.length > 8)? '<label>' + pn + '</label>': '';

    if(index < 3) {
      var li = ($('#dwPropertySelected li').length > 1)? '<li class="dwp-item"><div class="dwp-link">'+ pi +'</div><div class="dwp-actions"><a href="" class="dwp-only">only</a><a href="" class="dwp-remove">&times;</a></div>' + pnLabel + '</li>' : '<li class="dwp-item"><div class="dwp-link">'+ pi +'</div>' + pnLabel + '</li>';
      $(li).appendTo('#dwPropertyLogo');

      // apply text overflow for longer text
      var iw = $('#dwPropertyLogo .dwp-item:last-child');
      if(iw.innerWidth() == 95) {
        iw.find('.dwp-link').addClass('overflow');
      }

    } else {

      $('#dwExtraProperty').removeClass('d-none');

      $('#dwExtraProperty .dropdown-menu').append('<div class="dropdown-item"><div>'+ pi +'</div><div class="dwp-actions"><a href="" class="dwp-only">only</a><a href="" class="dwp-remove">&times;</a></div></div>');
      $('#dwExtraPropertyCount').text($('#dwExtraProperty .dropdown-item').length);
    }
  });

  if(!$('#dwExtraProperty .dropdown-item').length) {
    $('#dwExtraProperty').addClass('d-none');
  }
}

displayPropertyLogo();

// Count property selected and
// enable first child item if items are more than one.
function countPropertySelected() {
  var propertySelectedCount = $('#dwPropertySelected .dw-property-item').length;
  var propertySelectedFirst  = $('#dwPropertySelected .dw-property-item:first-child');

  if(propertySelectedCount > 1) {
    propertySelectedFirst.find('.form-checkbox').removeClass('d-none');
    propertySelectedFirst.find('.nav-only').removeClass('d-none');
  } else {
    propertySelectedFirst.find('.form-checkbox').addClass('d-none');
    propertySelectedFirst.find('.nav-only').addClass('d-none');
  }

  $('#propCount').text(propertySelectedCount);
}

countPropertySelected();

// Launch property menu
$('#dwPropertyMenu').on('click', function(e){
  e.preventDefault();
  $('#dwProperty').addClass('show');
  $('#dwBackdrop').addClass('show');
});

// Hide property menu
$('body').on('click', '#dwBackdrop', function(){
  $(this).removeClass('show');
  $('#dwProperty').removeClass('show');
  $('body').removeClass('main-menu-show leftbar-show');
});

// Process selected property items
$('.dw-property-group').on('click', '.form-checkbox', function(){
  $(this).toggleClass('checked');

  // check for any checked items
  var parent = $(this).closest('.dw-property');
  var hasChecked = parent.find('.checked').length;

  if(hasChecked > 0) {
    parent.addClass('show-footer');
  } else {
    parent.removeClass('show-footer');
  }

  propMenu.update();

});

// Move checked items to selected items
$('#dwApplySelected').on('click', function(){

  $('.dw-property-group').each(function(){
    $(this).find('.checked').each(function(){
      var target = $(this).closest('.dw-property-group').attr('data-target');
      $(this).closest('.dw-property-item').appendTo(target);

      $(this).removeClass('checked');
    });
  });

  displayPropertyLogo();
  countPropertySelected();

  $('.dw-property').removeClass('show-footer');

  $('#dwProperty').removeClass('show');
  $('#dwBackdrop').removeClass('show');

});

// Selecting only a single property item in offset property menu
$('#dwProperty').on('click', '.nav-only', function(e){
  e.preventDefault();

  var item = $(this).closest('.dw-property-item');

  $('#dwPropertySelected li').each(function(e){
    if(item != $(this)) {
      $(this).find('.form-checkbox').removeClass('d-none');
      $(this).find('.nav-only').removeClass('d-none');

      $('#dwPropertyAll').prepend($(this));
    }
  });

  $('#dwPropertySelected').html(item);

  countPropertySelected();
  displayPropertyLogo();

  propMenu.update();

  $('#dwProperty').removeClass('show');
  $('#dwBackdrop').removeClass('show');
});

// Selecting only a single property item in header
$('.dw-header').on('click', '.dwp-only', function(e){
  e.preventDefault();
  var propItem;

  if($(this).closest('.dropdown-item').length) {
    var propName = $(this).closest('.dropdown-item').find('> div:first-child span:first-child').text();
  } else {
    var propName = $(this).closest('.dwp-item').find('.dwp-link span:first-child').text();
  }

  $('#dwPropertySelected li').each(function(e){
    if(propName == $(this).find('h6 span:first-child').text()) {
      propItem = $(this);
    } else {
      $('#dwPropertyAll').prepend($(this));
    }
  });

  $('#dwPropertySelected').html(propItem);

  countPropertySelected();
  displayPropertyLogo();
});

// Removing a property from header
$('.dw-header').on('click', '.dwp-remove', function(e){
  e.preventDefault();

  if($(this).closest('.dropdown-item').length) {
    var propName = $(this).closest('.dropdown-item').find('> div:first-child span:first-child').text();
  } else {
    var propName = $(this).closest('.dwp-item').find('.dwp-link span:first-child').text();
  }

  $('#dwPropertySelected li').each(function(e){
    if(propName == $(this).find('h6 span:first-child').text()) {
      $('#dwPropertyAll').prepend($(this));
    }
  });

  countPropertySelected();
  displayPropertyLogo();
});


/////////////////////////////////////////////////////////////////////////////

$('#dwNav').on('click', '.has-sub', function(e){
  e.preventDefault();
  $(this).parent().toggleClass('show');
  $(this).parent().siblings().removeClass('show');
});

$(document).on('click touchstart', function(e){
  e.stopPropagation();

  if (window.matchMedia('(min-width: 992px)').matches) {
    // close header sub menu
    var headMenu = $(e.target).closest('.show').length;
    if(!headMenu) {
      $('#dwNav .show').removeClass('show');
    }
  }
});

$('#dwMainMenu').on('click', function(e){
  e.preventDefault();
  $('body').toggleClass('main-menu-show');
});

$('#dwAdminMenu').on('click', function(e){
  e.preventDefault();
  $('body').toggleClass('leftbar-show');
})
