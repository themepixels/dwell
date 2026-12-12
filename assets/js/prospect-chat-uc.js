
'use strict';

$('body').on('click', '#pcMenu', function(e){
  e.preventDefault();

  $('.unioncommons').addClass('faded');

  $(this).addClass('d-none');
  $('#pcPanel').addClass('show');
  $('#pcNav').removeClass('show');

  $('.response-item-welcome').removeClass('d-none');

  setTimeout(function(){
    $('.response-item-welcome').addClass('show');
    $('#responseOptions').removeClass('d-none');

    setTimeout(function(){
      $('#responseOptions').addClass('show');
      $('#pcAskQuestion').addClass('clicking');

      setTimeout(function(){
        $('#pcAskQuestion').trigger('click');
      }, 800);
    }, 500);
  }, 500);
});

$('body').on('mouseover', '#pcMenu', function(e) {
  $('#pcNav').addClass('show');
})

$('body').on('click', '#pcClose', function(e){
  e.preventDefault();

  $('#pcPanel').removeClass('show');
  $('#pcMenu').removeClass('d-none');
});

$('#responseGroup').on('resize', function(e){
  $('.proschat-body').animate({ scrollTop: scroll.prop('scrollHeight') }, 1000);
  //console.log('tt');
});

function response_typing() {
  setTimeout(function(){
    $('#responseTyping').addClass('show');
    $('#responseTyping').insertAfter($('.response-item:last-child'));
    $('#prosChatBody').scrollTop($('#prosChatBody')[0].scrollHeight);

    setTimeout(function(){
      $('#responseTyping').removeClass('show');
    }, 1000);
  }, 500);
}

$('.card-response-option').on('click', function(e){
  e.preventDefault();
  $(this).closest('.response-options').addClass('d-none').removeClass('show');
  response_typing();
});


$('#pcAskQuestion').bind('click', function(e){
  e.preventDefault();

  $('#responseOptions').removeClass('show').addClass('d-none');
  $('<li class="response-item show"><div class="response-chat">I have a question</div></li>').insertBefore('#responseTyping');

  response_typing();

  setTimeout(function(){
    var cn = '<div class="avatar"><i class="ri-rocket-2-fill"></i></div>';
    cn += '<div class="card-response"><p class="mb-0">Of course! I\'m here to help. I can assist you with finding available apartments, scheduling tours and answering other leasing questions. What is your question?</p></div>';

    $('<li class="response-item response-item-question  show">' + cn + '</li>').insertBefore('#responseTyping');

    $('#pcPanel').addClass('show-chatbox');
    $('#inputQuestion').focus();

    $('#prosChatBody').scrollTop($('#prosChatBody')[0].scrollHeight);
    $('#inputQuestion').val('');

    setTimeout(function(){
      var text = 'what is your cheapest 1 bedroom apartment?';
      var index = 0;
      var speed = 50; // typing speed in milliseconds

      function type() {
        if (index < text.length) {
          $('#inputQuestion').val($('#inputQuestion').val() + text.charAt(index));
          index++;
          setTimeout(type, speed);

        } else {
          setTimeout(function(){
            $('#btnSubmitQuestion').trigger('click');
            $('#prosChatBody').scrollTop($('#prosChatBody')[0].scrollHeight);
            $('#inputQuestion').val('');

            setTimeout(function(){
              response_typing();

              setTimeout(function(){
                $('#responseBedroom').insertAfter($('.response-item:last-child'));
                $('#responseProperty').insertAfter($('.response-item:last-child'));

                $('#responseBedroom').addClass('show');
                $('#responseProperty').addClass('show');

                $('#prosChatBody').scrollTop($('#prosChatBody')[0].scrollHeight);

                $('#pagerNext').removeClass('d-none');
              }, 2000);
            }, 500);
          }, 1000);
        }
      }
      type();
    }, 1000);

  }, 2000);
});

$('#btnSubmitQuestion').on('click', function(e){
  e.preventDefault();

  var q = $('#inputQuestion').val();
  if(q === '') {
    $('#inputQuestion').addClass('invalid');
  } else {
    $('<li class="response-item show"><div class="response-chat">'+q+'</div></li>').appendTo('#responseGroup');
    $(this).closest('.response-item').removeClass('show');
    $('#prosChatBody').scrollTop = $('#prosChatBody').scrollHeight;
  }
});

$('html').keydown(function(e){
  // left arrow key
  if(e.which == 37) {
    var activeSection = $('[data-role="content"]:not(.d-none)');
    if(activeSection.prev().length) {
      activeSection.prev().removeClass('d-none').siblings().addClass('d-none');
    } else {
      window.location.href = 'one.html'
    }
  }

  // right arrow key
  if(e.which == 39) {
    var activeSection = $('[data-role="content"]:not(.d-none)');
    if(activeSection.next().length) {
      activeSection.next().removeClass('d-none').siblings().addClass('d-none');
    } else {
      window.location.href = 'three.html';
    }
  }
});
