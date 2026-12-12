'use strict'

// Adding page number
function generatePageNumber() {

  var totalPage = $('#pageBody .page:not(.d-none)').length;

  $('#pageBody').find('.page:not(.d-none)').each(function(i,e){
    $(this).find('.page-number').text(i + 1);
    $(this).find('.total-number').text(totalPage);
  });
}

generatePageNumber();



// For displaying modal directly from url
// For demo use only
$.urlParam = function(name){
  var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
  return (results)? results[1] : 0;
}

if($.urlParam('apptotal')) {
  $('.initials').each(function(){
    var count = 1;

    while(count < $.urlParam('apptotal')) {
      var ip = $(this).find('.input-field:first-of-type').clone();
      ip.attr('data-id', 'initial-'+(count+1));
      ip.appendTo($(this));
      count++;
    }
  });

  // for signature
  $('.row-signature').each(function(){
    var count = 1;
    while(count < $.urlParam('apptotal')) {

      var cs = $(this).find('> div:first-child').clone();
      $(this).prepend(cs);
      count++;
    }
  });

}

$('.row-signature').each(function(){
  var apptotal = ($.urlParam('apptotal'))? $.urlParam('apptotal') : 1;
  var sc = $(this).find('> div');
  sc.each(function(i,e){
    $(this).find('> .input-field').attr('data-id','signature-'+(i+1));
  });
});

$('.resident-field').on('focusin focusout', function(e){
  var t = $(this).text();

  if(e.type == 'focusout' && t != '') {
    $(this).addClass('focusout');
  } else {
    $(this).removeClass('focusout');
  }
});
