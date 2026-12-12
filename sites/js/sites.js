'use strict';

$(document).on('click touchstart', function(e) {
  e.stopPropagation();

  // Close property dropdown
  if(!$(e.target).closest('#siteMenuDropdown').length) {
    $('#siteMenuDropdown').removeClass('show');
    $('#siteMenuDropdown').find('.dropdown-menu-site').removeClass('show');
  }
});

// Open property dropdown
$('#siteMenuLink').on('click', function(e){
  e.preventDefault();
  $(this).parent().toggleClass('show');
  $(this).siblings('.dropdown-menu-site').toggleClass('show');
});


// Function to switch between sidebar panes
function switchSidebarPane(nxtPane, dir) {
  var curPane = $('.site-sidebar-pane.show');

  if(dir) {
    curPane.removeClass('show');
    nxtPane.toggleClass('hide show');
  } else {
    curPane.toggleClass('hide show');
    nxtPane.addClass('show');
  }
}

////////////
const siteFrame = document.getElementById('siteFrame');
const siteHost = '../mt/';

$('#sidebarSiteBuilder').on('click', '.nav-link', function(e){
  e.preventDefault();

  var href = $(this).attr('href');
  siteFrame.src = siteHost + href;

  $('#sidebarSiteBuilder .nav-link').removeClass('active');
  $(this).addClass('active');
});

// On Load Iframe
$('#siteFrame').on('load', function() {

  // Main Menu
  $('#paneOverview').on('click', '.nav-link', function(e){
    e.preventDefault();

    var targetPanel = $(this).attr('href');

    // remove active menu in main menu
    $('#paneOverview .nav-link').removeClass('active');

    if($(this).hasClass('has-sub')) {

      switchSidebarPane($(targetPanel), false);

      var dataContent = $(this).attr('data-content');

      if(dataContent) $(dataContent).addClass('show').siblings().removeClass('show');
      else $('#sitePreview').addClass('show').siblings().removeClass('show');

      $('#siteSidebar').find('.nav-item').removeClass('show-sub');
      $('#siteSidebar').find('.nav-sub').slideUp('fast');

    } else if($(this).hasClass('has-nav')) {

      // Show submenu of current menu while hiding previously shown submenu
      $(this).siblings('.nav-sub').slideDown('fast');
      $(this).parent().addClass('show-sub');

      $(this).parent().siblings().find('.nav-sub').slideUp('fast');
      $(this).parent().siblings().removeClass('show-sub');

    } else {

      // Show current content while hiding previously shown content
      $(targetPanel).addClass('show').siblings().removeClass('show');

      // Set current menu as active while unsetting previously active menu
      $(this).addClass('active').siblings('.nav-link').removeClass('active');
    }
  });

  // Switch between sidebar panes
  $('[data-role="link-pane"]').on('click', function(e) {
    e.preventDefault();

    var nxtPane = $(this).attr('href');
    var direction = ($(this).attr('data-back'))? true : false;

    switchSidebarPane($(nxtPane), direction);

    if(nxtPane == '#sidebarOverview') {
      $('#sitePreview').addClass('show').siblings().removeClass('show');
    }
  });

  // Edit site button
  $('#btnEditSite').on('click', function(e) {
    $('body').addClass('site-preview-edit');

    setTimeout(function(){
      $('#btnEditSite').addClass('d-none');
      $('#btnSaveSite, #btnExitSite').removeClass('d-none');
      $('#siteManageGroup').addClass('ontop');

      $('#siteFrame').prop('contentWindow').siteEditMode();
    }, 350);
  });

  // exit edit
  $('#btnExitSite').on('click', function(e) {
    $('body').removeClass('site-preview-edit');

    $('#siteFrame').prop('contentWindow').siteEditMode(false);

    setTimeout(function(){
      $('#btnEditSite').removeClass('d-none');
      $('#btnSaveSite, #btnExitSite').addClass('d-none');
      $('#siteManageGroup').removeClass('ontop');
    }, 350);
  });

  // site preview
  $('#btnPreviewSite').on('click', function(e){
    e.preventDefault();
    $('body').addClass('preview-site');

    $('#siteFrame').prop('contentWindow').sitePreviewMode();
    $('#navEditing').removeClass('show');

    setTimeout(function(){
      $('#siteManageGroup').addClass('ontop');
    }, 350);
  });

  // exit site preview
  $('#btnPreviewExit').on('click', function(e){
    e.preventDefault();
    $('body').removeClass('preview-site');

    setTimeout(function(){
      if(!$('body').hasClass('site-preview-edit')) {
        $('#siteManageGroup').removeClass('ontop');
      } else {
        $('#siteFrame').contents().find('body').addClass('editing-mode');
      }
    }, 30);
  });


  // var elementItems = $('#siteFrame').contents().find('.element-item');
  // elementItems.each(function(){
  //   $(this).on('click', function(){
  //     var elementOptions = {};
  //     elementOptions['top'] = $(this).position().top;
  //     elementOptions['left'] = $(this).position().left;
  //     elementOptions['width'] = $(this).innerWidth();
  //     elementOptions['height'] = $(this).innerHeight();
  //     elementOptions['label'] = $(this).attr('data-label');
  //     elementOptions['required'] = ($(this).is('[data-element-required]'))? true : false;
  //
  //     //if($('#sitePreviewFrame').find('#navEditing').length) moveOptions(elementOptions);
  //     //else appendOptions(elementOptions);
  //   });
  // });

  // function appendOptions(options) {
  //   var btnEdit = $('<a href=""><i class="ri-pencil-line"></i></a>');
  //   var btnDelete = $('<a href=""><i class="ri-delete-bin-line"></i></a>');
  //   var navOptions = $('<nav id="navEditing" class="nav-editing"></nav>');
  //
  //   navOptions.css({
  //     top: options['top'],
  //     left: options['left'] + options['width']
  //   });
  //   navOptions.attr('data-label', options['label']);
  //
  //   if(options['required']) navOptions.attr('data-removable', true);
  //
  //   navOptions.append(btnEdit, btnDelete);
  //
  //   $('#sitePreviewFrame').append(navOptions);
  //
  //   navOptions.addClass('show');
  // }
  //
  // function moveOptions(options) {
  //   var navOptions = $('#sitePreviewFrame').find('#navEditing');
  //
  //   navOptions.css({
  //     top: options['top'],
  //     left: options['left'] + options['width']
  //   });
  //   navOptions.attr('data-label', options['label']);
  //   navOptions.addClass('show');
  //
  //   if(options['required']) navOptions.attr('data-removable', true);
  //   else navOptions.removeAttr('data-removable');
  // }

});
