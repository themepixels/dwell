'use strict'

// Append header panel
$.ajax({
  url: '../header.html',
  success: function(result){
    $('body').prepend(result);
  }
});

// Lease summary main body
const psMainBody = new PerfectScrollbar('#mainBody', {
  suppressScrollX: true
});

// Lease change sidebar
const psMainSidebarLeaseChange = new PerfectScrollbar('#mainSidebarLeaseChange', {
  suppressScrollX: true
});

// Renew summary main body
const psRenewSummary = new PerfectScrollbar('#renewSummary', {
  suppressScrollX: true
});

// Renewal lease details main body
const psMainRenewalLease = new PerfectScrollbar('#mainRenewalLease', {
  suppressScrollX: true
});

// Renewal details sidebar
const psSidebarRenewalDetails = new PerfectScrollbar('#mainSidebarRenewalDetails', {
  suppressScrollX: true
});

// Notice details sidebar
const psSidebarNoticeDetails = new PerfectScrollbar('#mainSidebarNoticeDetails', {
  suppressScrollX: true
});

// Transfer details sidebar
const psSidebarTransferDetails = new PerfectScrollbar('#mainSidebarTransferDetails', {
  suppressScrollX: true
});

// Transfer lease details sidebar
const psSidebarTransferLeaseDetails = new PerfectScrollbar('#mainSidebarTransferLeaseDetails', {
  suppressScrollX: true
});

$('.select2').select2({
  minimumResultsForSearch: Infinity,
  width: '100%'
});

// show sub content
$('.link-show-sub').on('click', function(e){
  e.preventDefault();
  var targ = $(this).attr('href');
  $(targ).removeClass('d-none').siblings('.un-main-body').addClass('d-none');

  $('body').removeClass('un-expand-main');
  $('#btnExpandMain').find('span:first-child').removeClass('d-none');
  $('#btnExpandMain').find('span:last-child').addClass('d-none');
});

$('.menu-actions').on('click', function(){
  var targ = $(this).attr('data-target');
  $(targ).removeClass('d-none').siblings('.un-main-body').addClass('d-none');
});

$('#toggleFactors').on('click', function(e){
  e.preventDefault();

  if($(this).text() == 'Expand') {
    $(this).text('Collapse');
    $('.factor-item').addClass('open');
  } else {
    $(this).text('Expand');
    $('.factor-item').removeClass('open');
  }

  psMainBody.update();
});

$('.un-main-sidebar .nav-link').on('click', function(e){
  $(this).addClass('active').siblings().removeClass('active');
});

// Upload application documents
$('#btnUploadApp').on('click', function(){
  $('#appUpload').trigger('click');
});

// display uploaded application documents
$('#appUpload').change(function() {
  var val = $(this).val(),
  val = val.length ? val.split('\\').pop() : '';

  var appNew = $('#listAppDocuments li:first-child').clone();
  var rndNum = Math.floor(Math.random() * 1000) + 1;

  appNew.find('span').text(val);
  appNew.attr('data-id', 'app' + rndNum);
  appNew.removeClass('d-none').appendTo('#listAppDocuments');

  if($('#listAppDocuments li').length > 1) {
    $('#btnUploadDocs').removeClass('btn-light').addClass('btn-primary');
  }
});

 // Upload income documents
 $('#btnUploadIncome').on('click', function(){
   $('#incomeUpload').trigger('click');
 });

 // display uploaded income documents
 $('#incomeUpload').change(function() {
   var val = $(this).val(),
   val = val.length ? val.split('\\').pop() : '';

   var appNew = $('#listIncomeDocuments li:first-child').clone();
   var rndNum = Math.floor(Math.random() * 1000) + 1;

   appNew.find('span').text(val);
   appNew.attr('data-id', 'inc' + rndNum);
   appNew.removeClass('d-none').appendTo('#listIncomeDocuments');

   if($('#listAppDocuments li').length > 1) {
     $('#btnUploadIncomeDocs').removeClass('btn-light').addClass('btn-primary');
   }
 });

  // Upload other documents
  $('#btnUploadOther').on('click', function(){
    $('#otherUpload').trigger('click');
  });

  // display uploaded other documents
  $('#otherUpload').change(function() {
    var val = $(this).val(),
    val = val.length ? val.split('\\').pop() : '';

    var appNew = $('#listOtherDocuments li:first-child').clone();
    var rndNum = Math.floor(Math.random() * 1000) + 1;

    appNew.find('span').text(val);
    appNew.attr('data-id', 'oth' + appLength);
    appNew.removeClass('d-none').appendTo('#listOtherDocuments');

    if($('#listAppDocuments li').length > 1) {
      $('#btnUploadOtherDocs').removeClass('btn-light').addClass('btn-primary');
    }
  });

  // remove uploaded documents
  $('.un-list-upload').on('click', 'a', function(e){
    e.preventDefault();

    var id = $(this).closest('li').attr('data-id');

    $('#modalDeleteDocument').modal('show');
    $('#btnDeleteUpload').attr('data-target', id);
   });

   $('body').on('click', '#btnDeleteUpload', function(){
     var targ = $(this).attr('data-target');
     $('li[data-id="' + targ + '"]').remove();

     $('#modalDeleteDocument').modal('hide');
   });


  // show next step from selecting document type
  $('#uploadDocumentNext').on('click', function(e){
    e.preventDefault();

    var val = $('input[name="uptype"]:checked').val();

    if(val == 'application') {
      $('#uploadApplication').removeClass('d-none').siblings('.un-main-body').addClass('d-none');
    }

    if(val == 'income') {
      $('#uploadIncome1').removeClass('d-none').siblings('.un-main-body').addClass('d-none');
    }

    if(val == 'other') {
      $('#uploadOther').removeClass('d-none').siblings('.un-main-body').addClass('d-none');
    }
  });

  // send document
  $('#btnSendDoc').on('click', function(e){
    e.preventDefault();
    $('#modalSendDocument').modal('show');
  });

  // document sent
  $('#btnSendDocument').on('click', function(){
    $('#modalSendDocument').modal('hide');
    $('#modalDocumentSent').modal('show');
  });

  // back to documents button
  $('.btn-back-documents').on('click', function(){
    $(this).closest('.modal').modal('hide');
    $('#mainDocuments').removeClass('d-none').siblings('.un-main-body').addClass('d-none');
  });

  // resend document
  $('.link-resend-document').on('click', function(e){
    e.preventDefault();

    $('#modalResendDocument').modal('show');
  });

  // resend document
  $('#btnResendDocument').on('click', function(){
    $('#modalResendDocument').modal('hide');
    $('#modalDocumentResent').modal('show');
  });

  // add person
  $('#btnAddPerson').on('click', function(e){
    e.preventDefault();

    var personCount = $('.people-group .people-item').length;
    var personItem = $('.people-group .people-item:first-child').clone();

    personItem.addClass('mt-4');
    personItem.find('.people-label').text('Person ' + (personCount + 1));
    personItem.find('.people-remove').removeClass('d-none');
    personItem.appendTo('.people-group');

    if($('.people-group .people-item').length > 1) {
      $('.people-group .people-item:first-child').find('.people-remove').removeClass('d-none');
    }

  });

  // remove a person
  $('.people-group').on('click', '.people-remove', function(e){
    e.preventDefault();
    $(this).closest('.people-item').remove();

    var personCount = $('.people-group .people-item').length;
    if(personCount == 1) {
      $('.people-remove').addClass('d-none');
    }

    $('.people-group .people-item').each(function(i){
      $(this).find('.people-label').text('Person ' + (i + 1));
    });
  });

  // toggle/collapse factor item
  $('[data-toggle="factor"]').on('click', function(){
    $(this).closest('.factor-item').toggleClass('open');
  });

  $('#appEmp1').on('click', function(){
    $('#colEmployeeDiscount').removeClass('d-none');
  });

  $('#appEmp2').on('click', function(){
    $('#colEmployeeDiscount').addClass('d-none');
  });

  $('#discBedBug1').on('click', function(){
    $('#colBedBug').removeClass('d-none');
  });

  $('#discBedBug2').on('click', function(){
    $('#colBedBug').addClass('d-none');
  });

  // Dropdown
  $('.ddown-link').on('click', function(e){
    e.preventDefault();
    $('.ddown').removeClass('show');

    $(this).closest('.ddown').toggleClass('show');
  });

  $(document).on('click touchstart', function(e){
    e.stopPropagation();

    // ddown
    var ddLink = $(e.target).closest('.ddown-link').length;
    var ddMenu = $(e.target).closest('.ddown-menu').length;
    if(!ddLink && !ddMenu) {
      $('.ddown').removeClass('show');
    }

  });

  $('.select2-1').select2({
    minimumResultsForSearch: Infinity,
    width: '100%',
    placeholder: 'Select Lease Terms'
  });

  $('.select2-2').select2({
    minimumResultsForSearch: Infinity,
    width: '100%',
    placeholder: 'Select Person'
  });

  $('#renewLease').on('click', function(e){
    e.preventDefault();
    $('#tabRenewLink').removeClass('d-none');
    $('#tabRenewLink').tab('show');

    $('#tabNoticeLink').addClass('d-none');
    $('#tabTransferLink').addClass('d-none');
    $('#tabAddPeopleLink').addClass('d-none');
    $('#tabRemovePeopleLink').addClass('d-none');
    $('#tabRefreshProfileLink').addClass('d-none');
  });

  $('#prepareNotice').on('click', function(e){
    e.preventDefault();
    $('#tabNoticeLink').removeClass('d-none');
    $('#tabNoticeLink').tab('show');

    $('#tabRenewLink').addClass('d-none');
    $('#tabTransferLink').addClass('d-none');
    $('#tabAddPeopleLink').addClass('d-none');
    $('#tabRemovePeopleLink').addClass('d-none');
    $('#tabRefreshProfileLink').addClass('d-none');
  });

  $('#transferNewUnit').on('click', function(e){
    e.preventDefault();

    $('#tabTransferLink').removeClass('d-none');
    $('#tabTransferLink').tab('show');

    $('#transferDetailsFrom').addClass('d-none');
    $('#transferDetailsUnit').removeClass('d-none');

    $('#transferProgressCommunity').addClass('d-none');
    $('#transferProgressUnit').removeClass('d-none');

    $('#tabNoticeLink').addClass('d-none');
    $('#tabRenewLink').addClass('d-none');
    $('#tabAddPeopleLink').addClass('d-none');
    $('#tabRemovePeopleLink').addClass('d-none');
    $('#tabRefreshProfileLink').addClass('d-none');
  });

  // Cancel renewal and remove renew tab
  $('#btnModalCancelRenewal').on('click', function(){
    $('#modalCancelRenewal').modal('hide');

    $('#tabLeaseLink').tab('show');
    $('#tabRenewLink').addClass('d-none');
  });

  // Cancel notice and remove notice tab
  $('#btnModalCancelNotice').on('click', function(){
    $('#modalCancelNoticeLease').modal('hide');

    $('#tabLeaseLink').tab('show');
    $('#tabNoticeLink').addClass('d-none');
  });

  $('.btn-comm-menu').on('click', function(e){
    e.preventDefault();
    $(this).parent().toggleClass('show');
    $(this).siblings('.dropdown-menu').toggleClass('show');
  });

  $(document).on('click touchstart', function(e){
    e.stopPropagation();

    // close switch property panel
    var commMenu = $(e.target).closest('.btn-comm-menu').length;
    var commDropMenu = $(e.target).closest('.dropdown-menu').length;

    if(!commMenu && !commDropMenu) {
      $('.dropdown').removeClass('show');
      $('.dropdown-menu').removeClass('show');
    }
  });

  $('[data-toggle="dropdown"]').on('click', function () {
    $('.btn-comm-menu').parent().removeClass('show');
    $('.btn-comm-menu').siblings('.dropdown-menu').removeClass('show');
  });

  $('#btnExpandMain').on('click', function(e){
    e.preventDefault();
    $('body').toggleClass('un-expand-main');
    $(this).find('span').toggleClass('d-none');
  });
