'use strict'

const pps = new PerfectScrollbar('#ppBody', {
  suppressScrollX: true
});

const ppc = new PerfectScrollbar('#ppChatWrapper', {
  suppressScrollX: true
});

$('body').on('click', '#menuPropertyProfile', function(e){
  e.preventDefault();
  $('body').toggleClass('pp-show');
});

var activeProperty = $('#activeProperty').text();
$('.pp-subtitle span').text(activeProperty);

// Property Profile close
$('.pp-close').on('click', function(e){
  e.preventDefault();
  $('body').removeClass('pp-show');
});

// Property Dropdown
$('#ppDropdownMenu .dropdown-item').on('click', function(e){
  e.preventDefault();

  var text = $(this).text();
  $('#activeProperty').text(text);

  $(this).addClass('active');
  $(this).siblings('.dropdown-item').removeClass('active');

  $('.pp-subtitle span').text(text);
});

$('.pp-item').on('click', function(e){
  e.preventDefault();

  var target = $(this).attr('href');
  var text = $(this).find('div').text();

  $(target).addClass('show');
  $(target).siblings().removeClass('show');

  $('.pp-home').addClass('d-none');
  $('.pp-header').addClass('sub');

  if(target == '#answerAssist') {
    $('.pp-subtitle h6').text('Answer Assist');
    $('#askInput').trigger('focus');
  } else {
    $('.pp-subtitle h6').text(text);
  }

  $('#ppBody').scrollTop(0);
  pps.update();

});

// Property Back to home
$('.pp-back').on('click', function(e){
  e.preventDefault();

  $('.pp-content').removeClass('show');
  $('.pp-home').removeClass('d-none');

  $('.pp-header').removeClass('sub');

  $('#ppBody').scrollTop(0);
});

$('#askInput').on('change keyup', function(e){
  var val = $(this).val();
  val = val.toLowerCase();
  //console.log(val);

  if(val == 'pet' || val == 'pets') {
    $('#ask2').removeClass('d-none');
    $('#ask2').siblings('.card-body').addClass('d-none');
  }
});

$('#askInput').on('focusin focusout', function(e){
  if(e.type == 'focusin') {
    $('.card-chat-ai').addClass('show');
  } else {
    if($(this).val() == '') {
      $('.card-chat-ai').removeClass('show');
    }
  }
});

$('.chat-ai-item').on('click', function(e){
  e.preventDefault();

  var tx = $(this).find('div').text();
  var cl = $('.pp-chat-item:first-child').clone();

  cl.removeClass('d-none');
  cl.find('.card-body').text(tx);
  cl.appendTo('.pp-chat-group');

  $('.card-chat-ai').removeClass('show');

  if(tx == 'Pet Fees') {
    setTimeout(function(){
      $('.pp-chat-item.pet-fees').removeClass('d-none').appendTo('.pp-chat-group');
      $('#askInput').val('');

      setTimeout(function(){
        $('#ask3').removeClass('d-none').siblings('.card-body').addClass('d-none');
      }, 500);
    }, 800);
  }
});


const comm = [17, 91, 93, 224];

$(document).on('keydown', function(e){
  if(comm.includes(e.keyCode)) {
    localStorage.setItem('command', e.keyCode);
  } else {
    if(!$(e.target).hasClass('form-control')) {

      // CMD+K - open property profile
      if(localStorage.getItem('command') && e.keyCode == 75) {
        console.log(e.keyCode);
        $('body').addClass('pp-show');
      } else {

        // Single shortcut key to every sub page
        var s = $('.pp-item[data-key="' + e.keyCode + '"]');
        s.trigger('click');
      }

      e.preventDefault();
    }

    if(localStorage.getItem('command') && e.keyCode == 66) {
      $('.pp-back').trigger('click');
      e.preventDefault();
    }
  }

  // Esc - closing property profile
  if(e.keyCode == 27) {
    $('body').removeClass('pp-show');
  }
});

// releasing command button
$(document).on('keyup', function(e){
  if(comm.includes(e.keyCode)) {
    localStorage.removeItem('command');
  }
});
