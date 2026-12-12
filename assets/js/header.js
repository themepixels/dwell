'use strict';

const msp = new PerfectScrollbar('#menuSwitchProperty', {
  suppressScrollX: true
});

const msc = new PerfectScrollbar('#menuSwitchCustomer', {
  suppressScrollX: true
});

new PerfectScrollbar('#ddNotification', {
  suppressScrollX: true
});

$('.property-menu-search input').on('focusin focusout', function(e) {
  var f = (e.type === 'focusin')? true : false;
  $(this).parent().toggleClass('onfocus', f);
});

$('#propItems').on('click', '.property-item', function(e){
  var tar = $(e.target).closest('.property-item');
  var ck = $(e.target).hasClass('.form-checkbox');
  var bt = $(e.target).hasClass('.btn-only');

  if(tar.length && !ck && !bt) {
    tar.find('.form-checkbox').toggleClass('checked');

    $('.property-menu-body').addClass('active');
    $('.pm-apply').removeClass('d-none');
  }

  if(ck) {
    var isChecked = ck.hasClass('checked');
    if(!ck.hasClass('disabled')) {
      ck.toggleClass('checked', !isChecked);
    }

    var ch = $('.property-menu-body').find('.checked').length;
    if(ch) {
      $('.property-menu-body').addClass('active');
      $('.pm-apply').removeClass('d-none');
    } else {
      $('.property-menu-body').removeClass('active');
      $('.pm-apply').addClass('d-none');
    }
  }

  if(bt) {
    var pmi = $('#propSelected').find('.pm-item');

    pmi.each(function(i,e){
      $(this).attr('class', 'property-item');
      $(this).find('.pm-logo').attr('class', 'property-item-logo');
      $(this).find('.pm-body').attr('class', 'property-item-body');
      $(this).find('.pm-link').attr('class', 'property-item-link');
      $(this).find('.form-checkbox').removeClass('checked disabled');

      $(this).prependTo('#propItems');
    });

    $('#pmCount').text('1');

    prtyGroup();
  }

  msp.update();
});

// $('#propItems').on('click', '.form-checkbox', function(){
//   var isChecked = $(this).hasClass('checked');
//   if(!$(this).hasClass('disabled')) {
//     $(this).toggleClass('checked', !isChecked);
//   }
//
//   var ch = $('.property-menu-body').find('.checked').length;
//   if(ch) {
//     $('.property-menu-body').addClass('active');
//     $('.pm-apply').removeClass('d-none');
//   } else {
//     $('.property-menu-body').removeClass('active');
//     $('.pm-apply').addClass('d-none');
//   }
//
//   msp.update();
// });

$('.prty-group').on('mouseenter mouseleave', '.prty-item-more', function(e){
  if(e.type === 'mouseenter') {
    $(this).popover('show');
  }
});

function prtyGroup() {
  var prtyCount = $('#propSelected .pm-item').length;
  var prtyLength = $('#propItems .property-item').length;
  var prtyFirst = $('.prty-group .prty-item:first-child');
  var prtyContent = '';

  $('.prty-group .prty-item:not(.prty-item-all):not(:first-child)').remove();
  prtyFirst.toggleClass('d-none', !prtyLength);

  $('#propSelected .pm-item').each(function(i,e){
    var name = $(this).find('h6 span').text();
    var initial = $(this).find('h6').attr('data-initial');
    var prtyWidth = 0;
    var prtyNew;

    if(prtyLength == 0) {
      prtyContent += '<div class="dropdown-item"><span>' + name + '</span><a href="" class="prty-remove">&times;</a></div>';
      $('#prtyLogo').removeClass('d-none');

    } else {
      $('#prtyLogo').addClass('d-none');

      if(i == 0) {
        prtyFirst.find('.prty-link span:first-child').text(name);
        prtyFirst.find('.prty-link span:last-child').text(initial);
        prtyFirst.toggleClass('removable', (prtyCount > 1));
        prtyWidth = prtyFirst.find('.prty-link').outerWidth();
        prtyNew = prtyFirst;

        if(prtyWidth == 150) {
          prtyNew.find('.prty-link').addClass('overflow');
        }

      } else if(i > 0 && i < 3) {
        var prtyClone = prtyFirst.clone();

        prtyClone.find('.prty-link span:first-child').text(name);
        prtyClone.find('.prty-link span:last-child').text(initial);
        prtyClone.toggleClass('removable', (prtyCount > 1));
        prtyClone.insertBefore('.prty-group .prty-item-all');
        prtyWidth = prtyClone.find('.prty-link').outerWidth();

        prtyNew = prtyClone;

        if(prtyWidth == 150) {
          prtyNew.find('.prty-link').addClass('overflow');
        } else {
          prtyNew.find('.prty-link').removeClass('overflow');
        }

      } else {
        prtyContent += '<div class="dropdown-item"><span>' + name + '</span><a href="" class="prty-remove">&times;</a></div>';
      }
    }

    if(prtyCount == 1) {
      $('#propSelected .form-checkbox').addClass('disabled hidden');
      $('#pmClearAll').addClass('d-none');
    }
  });



  if(prtyContent != '') {
    var more = '<li class="prty-item dropdown"><a href="" class="prty-item-more" data-toggle="dropdown">+<span></span></a>';
    more += '<div class="dropdown-menu"></div></li>';
    $(more).insertBefore('.prty-group .prty-item-all');

    $('.prty-item.dropdown').find('.dropdown-menu').html(prtyContent);

    $('.prty-item-more span').text($(prtyContent).length);
  }

  $('body').removeClass('switch-property-show');
}

prtyGroup();

$('#propSelected').on('mouseenter mouseleave click', '.pm-item', function(e){
  var sngle = $(this).find('.form-checkbox').hasClass('hidden');
  if(!sngle) {
    $(this).toggleClass('hover', (e.type === 'mouseenter'));
  } else {
    $(this).removeClass('hover');
  }
});

$('#selectProp').on('click', function(e){
  e.preventDefault();

  $('.property-menu-body').removeClass('active');
  $('.pm-apply').addClass('d-none');

  $('#propItems .property-item').each(function(){
    var isChecked = $(this).find('.checked').length;
    if(isChecked) {
      var name = $(this).find('.property-item-body h6').text();
      var initial = $(this).find('.property-item-body h6').attr('data-initial');

      $(this).attr('class', 'pm-item');
      $(this).find('.property-item-logo').attr('class', 'pm-logo');
      $(this).find('.property-item-body').attr('class', 'pm-body');
      $(this).find('.property-item-link').attr('class', 'pm-link');
      $(this).find('.form-checkbox').off();

      if($('#propSelected').hasClass('d-none')) {
        $('#propSelected .pm-item:first-child').remove();

        $('#selLabel').removeClass('d-none');
        $('#propSelected').removeClass('d-none');
      }

      $(this).appendTo('#propSelected');
      $('#propSelected .pm-item').find('.form-checkbox').removeClass('disabled hidden');
    }
  });

  // unselect
  $('#propSelected .form-checkbox').each(function(){
    var chk = $(this).hasClass('checked');

    if(!chk) {
      var pmi = $(this).parent();
      pmi.attr('class', 'property-item');
      pmi.find('.pm-logo').attr('class', 'property-item-logo');
      pmi.find('.pm-body').attr('class', 'property-item-body');
      pmi.find('.pm-link').attr('class', 'property-item-link');

      pmi.prependTo('#propItems');
    }
  });

  var ps = $('#propSelected .checked').length;
  if(ps == 1) {
    $('#propSelected .checked').addClass('hidden');
  }

  var propItemCount = $('#propItems .property-item').length;
  if(propItemCount == 0) {
    $('#pmLabel').addClass('d-none');
    $('#pmSearch').addClass('d-none');

    $('#prtyLogo').removeClass('d-none');

  } else {
    $('#pmLabel').removeClass('d-none');
    $('#pmSearch').removeClass('d-none');
  }

  $('#pmCount').text($('#propSelected .pm-item').length);

  msp.update();

  prtyGroup();
});

$('#propSelected').on('click', '.form-checkbox', function(){
  if(!$(this).hasClass('disabled')) {
    $(this).toggleClass('checked');

    $('.property-menu-body').addClass('active');
    $('.pm-apply').removeClass('d-none');

    var cc = $('#propSelected .checked').length;
    if(cc == 1) {
      $('#propSelected .checked').addClass('disabled');
    } else {
      $('#propSelected .checked').removeClass('disabled');
    }
  }

  var uc = $('#propSelected .form-checkbox:not(.checked)').length;
  if(!uc) {
    $('.property-menu-body').removeClass('active');
    $('.pm-apply').addClass('d-none');
  }
});

// Select all properties
$('#propSelectAll').on('click', function(e){
  e.preventDefault();

  $('.property-item .form-checkbox').each(function(){
    $(this).addClass('checked');
  });

  $('.property-menu-body').addClass('active');
  $('.pm-apply').removeClass('d-none');
});

$('#pmSwitchCustomer').on('click', function(e){
  e.preventDefault();

  $('#propMenu').addClass('switch-customer-show');
})

$('#custItems .property-item').on('click', function(){
  var cname = $(this).find('h6').text();
  $('#activeCustomer').text(cname);

  $('#propMenu').removeClass('switch-customer-show');

  $('#selLabel').addClass('d-none');
  $('#propSelected').addClass('d-none');
});

$('.btn-only').on('click', function(e){
  e.preventDefault();

  $('#pmLabel').removeClass('d-none');
  $('#pmSearch').removeClass('d-none');

  var siblings = $(this).closest('.pm-item').siblings();

  siblings.each(function(i,e){
    $(this).attr('class', 'property-item');
    $(this).find('.pm-logo').attr('class', 'property-item-logo');
    $(this).find('.pm-body').attr('class', 'property-item-body');
    $(this).find('.pm-link').attr('class', 'property-item-link');
    $(this).find('.form-checkbox').removeClass('checked');

    $(this).prependTo('#propItems');
  });

  $('#pmCount').text('1');

  prtyGroup();
});


$('.prty-group').on('click', '.prty-remove', function(e){
  e.preventDefault();

  var name = $(this).siblings().text();
  $(this).parent().remove();

  $('#propSelected .pm-item').each(function(){
    var name2 = $(this).find('h6').text();
    if(name === name2) {
      $(this).attr('class', 'property-item');
      $(this).find('.pm-logo').attr('class', 'property-item-logo');
      $(this).find('.pm-body').attr('class', 'property-item-body');
      $(this).find('.pm-link').attr('class', 'property-item-link');
      $(this).find('.form-checkbox').removeClass('checked');

      $(this).prependTo('#propItems');

      var curCount = $('#pmCount').text();
      $('#pmCount').text(parseInt(curCount) - 1);

      prtyGroup();
    }
  });

  $('#pmLabel').removeClass('d-none');
  $('#pmSearch').removeClass('d-none');
});


$('.prty-group').on('click', '.prty-item:not(:last-child) .prty-link, .dropdown-item span', function(e){
  e.preventDefault();

  var name = $(this).text();

  $('#modalProp').find('.modal-title').text(name);
  $('#modalProp').modal('show');
});

//----------------------


$('#pipelineDot').on('mouseenter mouseleave', function(e){
  $('#taskToday').toggleClass('show', (e.type === 'mouseenter'));
});

$('.link-clear').tooltip();

$('.link-clear').on('click', function(e){
  e.preventDefault();
  //$(this).closest('.list-group-item').remove();
});

$('#ddMore').on('click', function(e){
  e.preventDefault();
});

// Add slideDown animation to Bootstrap dropdown when expanding.
$('.header .dropdown').on('show.bs.dropdown', function() {
  $(this).find('.dropdown-menu').first().stop(true, true).fadeIn(300);
});

// Add slideUp animation to Bootstrap dropdown when collapsing.
$('.header .dropdown').on('hide.bs.dropdown', function() {
  $(this).find('.dropdown-menu').first().stop(true, true).fadeOut(300);
});

$(document).on('click', '.dropdown-notification .dropdown-menu', function(e){
  e.stopPropagation();
  var c = $(e.target).closest('.link-clear').length;
  if(c) {
    $(e.target).closest('.list-group-item').fadeOut();
  }
});
