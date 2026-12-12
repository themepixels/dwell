'use strict'

const psSiteSidebar = new PerfectScrollbar('#sitePanelSidebar', {
  suppressScrollX: true
});

$('.site-droplink').on('click', function(){
  $(this).parent().toggleClass('show');
});

$('.site-item:not(:active)').on('click', function(e){
  //e.preventDefault();

  $(this).addClass('active').siblings().removeClass('active');

  var siteName = $(this).find('> div span:first-child').text();
  var siteIcon = $(this).find('.site-icon').clone();
  var drop = $(this).closest('.site-dropdown').find('.site-droplink');

  drop.find('.site-name').text(siteName);
  drop.find('.site-icon').replaceWith(siteIcon);

  $(this).closest('.site-dropdown').removeClass('show');

  if(!$(e.target).closest('.site-link').length) {
    var url = $(this).attr('data-url');
    location.href = url;
  }

});

$(document).on('click touchstart', function(e){
  e.stopPropagation();

  // close switch site property menu
  var siteMenu = $(e.target).closest('.site-dropmenu').length;
  var siteLink = $(e.target).closest('.site-droplink').length;

  if(!siteMenu && !siteLink) $('.site-dropdown').removeClass('show');

  // close switch property panel
  var section = $(e.target).closest('.site-section').length;
  var navSection = $(e.target).closest('#navSection').length;
  var toggleMenu = $(e.target).closest('#sidebarToggleMenu').length;
  if(!section && !navSection && !toggleMenu) $('#sitePageSections .site-section').removeClass('selected');
});

// switch tab component
$('.btn-switch-group a').on('click', function(e) {
  e.preventDefault();

  var icon = $(this).find('i').attr('class');

  $(this).addClass('active').siblings().removeClass('active'); // Set tab as active while siblings inactive
  //$(this).find('i').attr('class', icon.replace('line', 'fill')); // Switch tab icon to fill

  // Switch tab siblings to line
  // $(this).siblings().each(function(){
  //   var icon = $(this).find('i').attr('class');
  //   $(this).find('i').attr('class', icon.replace('fill', 'line'));
  // });
});

// Showing tab content based from tab target
$('#siteSidebarSwitchTab a').on('click', function(e) {
  e.preventDefault();

  var target = $(this).attr('href');
  $(target).removeClass('d-none').siblings('.sidebar-pane').addClass('d-none');

  psSiteSidebar.update();
});


$('#sidebarToggleMenu').on('click', function(e){
  e.preventDefault();

  $('#sitePanel').toggleClass('sidebar-min');

  if($('#sitePanel').hasClass('edit-section')) {
    $('#zoomSize span:first-child').toggleClass('active');
    $('#zoomSize span:nth-child(2)').toggleClass('active');
    $('#btnZoomOut').toggleClass('disabled');
  } else {
    if(!$('#zoomSize .active').is(':first-child')) {
      $('#zoomSize span:last-child').toggleClass('active');
      $('#zoomSize span:nth-child(2)').toggleClass('active');

      $('#btnZoomIn').toggleClass('disabled');
    }
  }
});

// sidebar pages menu
$('#navSite .nav-item').on('mouseleave', function() {
  $(this).find('.dropdown').removeClass('show');
  $(this).find('.dropdown-menu').removeClass('show');
  $(this).find('.dropdown-link').attr('aria-expanded', 'false');
});

// add new page
$('#linkAddNewPage').on('click', function(e){
  e.preventDefault();

  $('#itemNewPage').insertAfter('#navSite .nav-item:first-child');
  $('#itemNewPage').removeClass('d-none');
  $('#itemNewPage').find('.form-control').focus().select();
});

// adding new page
$('#itemNewPage .form-control').on('focusout', function() {
  var isRename = $(this).closest('.nav-item').attr('data-rename');
  //console.log(isRename);

  if(isRename == undefined) {
    var navItemCount = $('#navSite .nav-item:not(.nav-item-new)').length;
    var navItemNew = $('#navSite .nav-item:first-child').clone();

    $('#navSite .nav-link').removeClass('active');

    navItemNew.find('.nav-link').addClass('active');
    navItemNew.find('.nav-link').attr('data-id', 'SP' + (navItemCount + 1) + '00');
    navItemNew.find('.nav-link span').text($(this).val());
    navItemNew.insertAfter('#itemNewPage');

    navItemNew.find('.nav-link').trigger('click');

  } else {
    $('#navSite .nav-link[data-id='+isRename+']').find('span').text($(this).val());
    $('#navSite .nav-link[data-id='+isRename+']').closest('.nav-item').removeClass('d-none');

    $('#itemNewPage').removeAttr('data-rename');
  }

  $('#itemNewPage .form-control').val('New Page');
  $('#itemNewPage').addClass('d-none');
});

// open page settings
$('#navSite').on('click', '.page-settings', function(e){
  e.preventDefault();

  $('#sitePanel').removeClass('edit-section');
  $('#sitePanel').addClass('edit-page-settings site-panel-50');
});

// close page settings
$('#panePageSettings .link-icon-close').on('click', function(e) {
  e.preventDefault();
  $('#sitePanel').removeClass('edit-page-settings site-panel-50');
});

// rename page
$('#navSite').on('click', '.page-rename', function(e){
  e.preventDefault();

  var navItem = $(this).closest('.nav-item');
  var pageId = navItem.find('.nav-link').attr('data-id');
  var pageName = navItem.find('.nav-link span').text();

  $('#itemNewPage').attr('data-rename', pageId);
  $('#itemNewPage').find('.form-control').val(pageName);
  $('#itemNewPage').insertAfter(navItem).removeClass('d-none');

  $('#itemNewPage').find('.form-control').focus().select();

  navItem.addClass('d-none');
});

// duplicate page
$('#navSite').on('click', '.page-duplicate', function(e){
  e.preventDefault();

  var navItemCount = $('#navSite .nav-item:not(.nav-item-new)').length;

  var pageItem = $(this).closest('.nav-item');
  var pageItemClone = pageItem.clone();

  $('#navSite .nav-link').removeClass('active');

  pageItemClone.insertAfter(pageItem);

  pageItemClone.find('.nav-link').addClass('active');
  pageItemClone.find('.nav-link').attr('data-id', 'SP' + (navItemCount + 1) + '00');
  pageItemClone.find('.nav-link span').append(' 2');

  pageItemClone.find('.dropdown, .dropdown-menu').removeClass('show');

  pageItemClone.find('.nav-link').trigger('click');
});

// delete page
$('#navSite').on('click', '.page-delete', function(e){
  e.preventDefault();

  var pageName = $(this).closest('.nav-item').find('.nav-link span').text();
  var pageId = $(this).closest('.nav-item').find('.nav-link').attr('data-id');

  $('#modalDeletePageName').text(pageName);
  $('#modalDeletePage').modal('show');

  $('#deletePage').attr('data-target', pageId);
});

$('#deletePage').on('click', function(e){
  e.preventDefault();

  var target = $(this).attr('data-target');

  $('#modalDeletePage').modal('hide');

  $('#navSite .nav-link[data-id="'+target+'"]').parent().addClass('delete deleting');

  setTimeout(function(){
    $('#navSite .nav-link[data-id="'+target+'"]').parent().remove();
  }, 600);
});

// Site pages navigation
$('#sitePanelSidebar').on('click', '#navSite .nav-link', function(e) {
  e.preventDefault();

  $(this).addClass('active').parent().siblings().find('.nav-link').removeClass('active');

  $('#sitePageSections').attr('data-label', $(this).find('span').text());

  var dataId = $(this).attr('data-id');

  $('#sitePageSections .site-section').each(function(){
    if(!$(this).hasClass('fixed')) {
      var dataPage = $(this).attr('data-page');

      if(dataId == dataPage) $(this).removeClass('d-none');
      else $(this).addClass('d-none');

      var sectionCount = $('#sitePageSections .site-section[data-page=' + dataId + ']').length;

      if(!sectionCount) $('#siteSectionEmpty').addClass('show');
      else $('#siteSectionEmpty').removeClass('show');
    }
  });

  $('#navSection .nav-item').each(function(){
    if(!$(this).hasClass('fixed')) {
      var dataPage = $(this).attr('data-page');

      if(dataId == dataPage) $(this).removeClass('d-none').addClass('draggable');
      else $(this).addClass('d-none').removeClass('draggable');
    }
  });

  $('#navSection .nav-link').removeClass('active');

  $('#sitePanel').removeClass('edit-section');
  zoomPage(75);

  $('.site-panel-body').scrollTop(0);
});

// site section
$('#sitePageSections').on('click', '.site-section', function(e) {
  e.preventDefault();
  $(this).addClass('selected').siblings().removeClass('selected');
});

$('#navSection .nav-item').on('mouseenter mouseleave', function(e){
  var dataLabel = $(this).find('.nav-link > span').text();

  $('.site-section[data-label="'+dataLabel+'"]').toggleClass('hover');

  if(e.type == 'mouseleave') {
    $(this).find('.dropdown').removeClass('show');
    $(this).find('.dropdown-menu').removeClass('show');
  }
});

// Section navigation
$('#sitePanelSidebar').on('click', '#navSection .nav-link', function(e){
  e.preventDefault();

  var sectionID = $(this).parent().attr('data-id');

  // set section as selected
  var selectedSection = $('#sitePageSections .site-section[data-id="'+sectionID+'"]');
  selectedSection.addClass('selected').siblings().removeClass('selected');

  // set title of edit section panel
  $('#editSectionTitle').text('Edit: '+ selectedSection.attr('data-label'));

  // show edit section panel
  var sectionEdit = $('#editSectionPanelGroup').find('.edit-body[data-id="'+ sectionID +'"]');
  sectionEdit.removeClass('d-none').siblings('.edit-body').addClass('d-none');

  // set active menu of section nav
  $(this).addClass('active');
  $(this).parent().siblings().find('.nav-link').removeClass('active');

  $('#sitePanel').addClass('edit-section');
  zoomPage(50);

  //$('.site-panel-body').scrollTop(selectedSection.position().top);

  $('.site-panel-body').animate({
    scrollTop: selectedSection.position().top
  }, 200);
});

// move section up
$('#sitePanelSidebar').on('click', '#navSection .section-up', function(e){
  e.preventDefault();

  var sectionId = $(this).closest('.nav-item').attr('data-section');
  var pageId = $(this).closest('.nav-item').attr('data-page');

  var itemAbove = $(this).closest('.nav-item').prev();
  $(this).closest('.nav-item').insertBefore(itemAbove);

  var currentSection = $('#sitePageSections').find('.site-section[data-page="'+pageId+'"][data-section="'+sectionId+'"]');

  currentSection.removeClass('hover');
  currentSection.insertBefore(currentSection.prev());

  $('.site-panel-body').animate({
    scrollTop: currentSection.position().top
  }, 200);
});

// move section up from site section
$('#sitePageSections').on('click', '.nav-link-up', function(e){
  e.preventDefault();

  var sectionID = $(this).closest('.site-section').attr('data-id');
  var sectionUp = $('#navSection .nav-item[data-id="'+sectionID+'"]').find('.section-up');

  sectionUp.trigger('click');
});

// move section down
$('#sitePanelSidebar').on('click', '#navSection .section-down', function(e){
  e.preventDefault();

  var sectionID = $(this).closest('.nav-item').attr('data-id');
  //var pageId = $(this).closest('.nav-item').attr('data-page');

  var itemBelow = $(this).closest('.nav-item').next();
  $(this).closest('.nav-item').insertAfter(itemBelow);

  var currentSection = $('#sitePageSections').find('.site-section[data-id="'+sectionID+'"]');

  currentSection.removeClass('hover');
  currentSection.insertAfter(currentSection.next());

  $('.site-panel-body').animate({
    scrollTop: currentSection.position().top
  }, 200);
});

// move section down from site section
$('#sitePageSections').on('click', '.nav-link-down', function(e){
  e.preventDefault();

  var sectionID = $(this).closest('.site-section').attr('data-id');
  var sectionDown = $('#navSection .nav-item[data-id="'+sectionID+'"]').find('.section-down');

  sectionDown.trigger('click');
});

// edit section
$('#sitePanelSidebar').on('click', '#navSection .section-edit', function(e){
  e.preventDefault();

  $(this).closest('.nav-item').find('.nav-link').trigger('click');
});

// delete section
$('#sitePanelSidebar').on('click', '#navSection .section-delete', function(e){
  e.preventDefault();

  var sectionName = $(this).closest('.nav-item').find('.nav-link span').text();
  var sectionID = $(this).closest('.nav-item').attr('data-id');

  $('#modalDeleteSectionName').text(sectionName);
  $('#modalDeleteSection').modal('show');

  $('#deleteSection').attr('data-target', sectionID);
});

$('#deleteSection').on('click', function(e){
  e.preventDefault();

  var target = $(this).attr('data-target');

  $('#modalDeleteSection').modal('hide');

  $('#navSection .nav-item[data-id="'+target+'"]').addClass('delete deleting');

  setTimeout(function(){
    $('#navSection .nav-item[data-id="'+target+'"]').remove();
    $('#sitePageSections .site-section[data-id="'+target+'"]').remove();
    $('#editSectionPanelGroup .edit-body[data-id="'+target+'"]').remove();
  }, 600);
});

// delete section from site section
$('#sitePageSections').on('click', '.nav-link-delete', function(e){
  e.preventDefault();

  var sectionID = $(this).closest('.site-section').attr('data-id');
  var sectionDelete = $('#navSection .nav-item[data-id="'+sectionID+'"]').find('.section-delete');

  sectionDelete.trigger('click');
});

// Close edit section
$('#editSectionClose').on('click', function(e){
  e.preventDefault();

  if(!$('#editFooter').hasClass('d-none')) {
    $('#modalUnsaved').modal('show');
  } else {
    $('#sitePanel').removeClass('edit-section site-panel-50');
    $('#navSection .active').removeClass('active');
    $('.edit-body').addClass('d-none');

    $('#zoomSize span:nth-child(2)').addClass('active').siblings().removeClass('active');
    $('#btnZoomOut').removeClass('disabled');

    if($('#sitePanel').hasClass('sidebar-min')) {
      $('#zoomSize span:last-child').addClass('active').siblings().removeClass('active');
      $('#btnZoomIn').addClass('disabled');
    }
  }
});

$('#modalUnsaved').on('hidden.bs.modal', function(){
  $('#sitePanel').removeClass('edit-section site-panel-50');
  $('#navSection .active').removeClass('active');
  $('.edit-body').addClass('d-none');

  $('#zoomSize span:nth-child(2)').addClass('active').siblings().removeClass('active');
  $('#btnZoomOut').removeClass('disabled');

  if($('#sitePanel').hasClass('sidebar-min')) {
    $('#zoomSize span:last-child').addClass('active').siblings().removeClass('active');
    $('#btnZoomIn').addClass('disabled');
  }

  //$('#btnSaveChanges').addClass('btn-light d-none').removeClass('btn-primary');
  $('#btnUndo').addClass('disabled');
  $('#editFooter').addClass('d-none');

  $('#editSectionPanelGroup').removeClass('changes');
  $('#btnPublish').removeClass('disabled');
});

// Edit section from section directly
$('#sitePageSections').on('click', '.nav-link-edit', function(e){
  e.preventDefault();

  $(this).addClass('active');

  var siteSection = $(this).closest('.site-section');
  var sectionID = siteSection.attr('data-id');

  // set section as selected
  siteSection.addClass('selected');

  // set title of edit section panel
  $('#editSectionTitle').text('Edit: '+ siteSection.attr('data-label'));

  // show edit section panel
  var sectionEdit = $('#editSectionPanelGroup').find('.edit-body[data-id="'+ sectionID +'"]');
  sectionEdit.removeClass('d-none').siblings('.edit-body').addClass('d-none');


  // set active menu of section nav
  var navSectionActive = $('#navSection .nav-item[data-id="'+sectionID+'"]');
  navSectionActive.siblings().find('.nav-link').removeClass('active');
  navSectionActive.find('.nav-link').addClass('active');

  if(!$('#sitePanel').hasClass('edit-section')) {
    $('#sitePanel').addClass('edit-section');

    if(!$('#sitePanel').hasClass('sidebar-min')) zoomPage(50);
    else zoomPage(75);
  }

  // show section tab
  $('#siteSidebarSwitchTab a:last-child').trigger('click');
});


$('.pane-link').on('click', function(e){
  e.preventDefault();

  var target = $(this).attr('href');
  $(target).removeClass('d-none').siblings('.sidebar-pane').addClass('d-none');

  psSiteSidebar.update();

  if($(this).hasClass('add-section-link')) {
    $('.site-panel-toolbar .btn-switch-group .active').removeClass('active');

    $('#sitePanel').removeClass('edit-section');
    $('#navSection .active').removeClass('active');
    $('.edit-body').addClass('d-none');
  }
});

function zoomPage(percent) {
  var activeZoom;

  switch(percent) {
    case 50:
      activeZoom = $('#zoomSize span:first-child');

      $('#btnZoomOut').addClass('disabled');
      $('#sitePanel').addClass('site-panel-50');

      break;

    case 75:
      activeZoom = $('#zoomSize span:nth-child(2)');

      $('#btnZoomIn, #btnZoomOut').removeClass('disabled');
      $('#sitePanel').removeClass('site-panel-50 sidebar-min edit-section');

      break;

    case 100:
      activeZoom = $('#zoomSize span:last-child');

      $('#btnZoomIn').addClass('disabled');
      $('#sitePanel').addClass('sidebar-min');

      break;

    default:
      activeZoom = $('#zoomSize span:nth-child(2)');

      $('#btnZoomIn, #btnZoomOut').removeClass('disabled');
  }

  activeZoom.addClass('active');
  activeZoom.siblings().removeClass('active');

  console.log('zoomPage');
}


$('#btnZoomIn').on('click', function(e){
  e.preventDefault();

  if(!$(this).hasClass('disabled')) {

    var zoomActive = $('#zoomSize .active');
    zoomActive.removeClass('active');
    zoomActive.next().addClass('active');

    if(zoomActive.next().is(':last-child')) {
      zoomPage(100);
      $(this).addClass('disabled');
    } else {
      zoomPage(75);
    }
  }
});

$('#btnZoomOut').on('click', function(e){
  e.preventDefault();

  if(!$(this).hasClass('disabled')) {

    var zoomActive = $('#zoomSize .active');
    zoomActive.removeClass('active');
    zoomActive.prev().addClass('active');

    if(zoomActive.prev().is(':first-child')) {
      zoomPage(50);
      $(this).addClass('disabled');
    } else {
      zoomPage(75);
    }
  }
});

$('#linkAddNewSection').on('click', function(e){
  $('#siteSectionEmpty').removeClass('show');
  $('#siteSectionDrop').addClass('show');
  $('#siteSectionDrop').insertAfter($('#sitePageSections .site-section:first-child'));

  $('.site-panel-body').animate({
    scrollTop: $('#sitePageSections .site-section:first-child').position().top
  }, 200);
});

function generateSectionID() {
  return Math.floor(Math.random() * (99999 - 10000 + 1) + 10000);
}

$('.section-link-item').on('click', function(e) {
  e.preventDefault();

  var dataLabel = $(this).attr('data-label');
  var dataSection = $(this).attr('data-section');
  var dataPage = $('#navSite .nav-link.active').attr('data-id');

  var dataID = 'sec' + generateSectionID();
  var siteSection = $('.site-section[data-id="'+dataID+'"]').length;
  while(siteSection) dataID = 'sec' + generateSectionID();

  var imgSrc = $(this).find('img').attr('src');

  var newNavSection = $('#navSectionClone').clone();
  newNavSection.removeAttr('id');
  newNavSection.attr('data-page', dataPage);
  newNavSection.attr('data-section', dataSection);
  newNavSection.attr('data-id', dataID);
  newNavSection.find('.nav-link span').text(dataLabel);
  newNavSection.removeClass('d-none');

  newNavSection.insertAfter($('#navSection .nav-item:first-child'));

  var newSection = $('#siteSectionClone').clone();

  newSection.attr('data-label', dataLabel);
  newSection.attr('data-section', dataSection);
  newSection.attr('data-page', dataPage);
  newSection.attr('data-id', dataID);
  newSection.removeAttr('id');
  newSection.removeClass('d-none');
  newSection.find('img').attr('src', imgSrc);

  newSection.insertAfter($('#siteSectionDrop'));

  if(dataSection == 'PR4') {
    $('.edit-body[data-id="sec00032"]').removeClass('d-none');
  } else if(dataSection == 'AR5') {
    $('.edit-body[data-id="sec00033"]').removeClass('d-none');
  } else if(dataSection == 'AR1') {
    $('.edit-body[data-id="sec00034"]').removeClass('d-none');
  } else {
    var newEditBody = $('#editBodyClone').clone();
    newEditBody.attr('data-id', dataID);
    newEditBody.removeAttr('id');
    newEditBody.insertBefore($('#editBodyClone'));
  }

  $('#siteSectionDrop').removeClass('show');

  // close add new section
  $('#sectionPane').removeClass('d-none').siblings('.sidebar-pane').addClass('d-none');

  setTimeout(function(){
    newNavSection.find('.nav-link').trigger('click');
  }, 10);

  psSiteSidebar.update();
});


/////////////////////////////

// sortable site pages
var navPage = document.getElementById('navSite');
new Sortable(navPage, {
  animation: 150,
  direction: 'vertical',
  draggable: '.nav-item',
  handle: '.drag-indicator',
  dragoverBubble: false
});

// sortable page sections
var navSection = document.getElementById('navSection');
new Sortable(navSection, {
  animation: 150,
  direction: 'vertical',
  draggable: '.draggable',
  onEnd: function (evt) {
		var itemEl = evt.item;  // dragged HTMLElement

    //console.log(evt.oldIndex + '--' + evt.newIndex);

    var pageId = $(itemEl).attr('data-page');
    var sectionId = $(itemEl).attr('data-section');

    var pageSections = $('#sitePageSections .site-section');
    var currentSection = pageSections[evt.oldIndex];

    if(evt.oldIndex < evt.newIndex) $(currentSection).insertAfter(pageSections[evt.newIndex]);
    else $(currentSection).insertBefore(pageSections[evt.newIndex]);

    $('.site-panel-body').animate({
      scrollTop: $(currentSection).position().top
    }, 200);
	}
});

$('[data-toggle="menu-item-edit"]').on('click', function(e){
  e.preventDefault();
  $(this).closest('.menu-item').find('> .menu-item-edit').addClass('show');
  $(this).closest('.menu-item').siblings().find('.menu-item-edit').removeClass('show');
});

$('[data-role="radio"] .nav-link').on('click', function(e){
  e.preventDefault();
  const targ = $(this).text();

  if(targ != 'none') {
    const targElem = $(this).parent().next().find('.nav-pane[data-id="'+targ+'"]');
    targElem.addClass('show').siblings().removeClass('show');
  } else {
    $(this).parent().next().find('.nav-pane').removeClass('show');
  }

  $(this).addClass('active').siblings().removeClass('active');
});

$('[data-dismiss="menu-item-edit"]').on('click', function(e){
  e.preventDefault();
  $(this).closest('.menu-item-edit').removeClass('show');
});


// close edit item
$('.edit-close').on('click', function(e){
  e.preventDefault();

  $(this).parent().removeClass('show');
});

// edit input
$('[data-edit="input"]').each(function(e){
  var val = $(this).attr('value');
  $(this).attr('data-original-value', val);
});

$('[data-edit="input"]').on('keyup change', function(e){
  var val = $(this).val();
  var oval = $(this).attr('data-original-value');
  if(val != oval) {
    //$('#btnSaveChanges').removeClass('btn-light d-none').addClass('btn-primary');
    $('#btnUndo').removeClass('disabled');
    $('#editFooter').removeClass('d-none');

    $('#editSectionPanelGroup').addClass('changes');
    $('#btnPublish').addClass('disabled');

  } else {
    //$('#btnSaveChanges').addClass('btn-light d-none').removeClass('btn-primary');
    $('#btnUndo').addClass('disabled');
    $('#editFooter').addClass('d-none');

    $('#editSectionPanelGroup').removeClass('changes');
    $('#btnPublish').removeClass('disabled');
  }
});

// nav radio
$('[data-edit="nav"]').each(function(){
  $(this).find('.active').attr('data-original-active', true);
});

$('[data-edit="nav"] .nav-link').on('click', function(e){
  e.preventDefault();

  if(!$(this).attr('data-original-active')) {
    //$('#btnSaveChanges').removeClass('btn-light d-none').addClass('btn-primary');
    $('#btnUndo').removeClass('disabled');
    $('#editFooter').removeClass('d-none');

    $('#editSectionPanelGroup').addClass('changes');
    $('#btnPublish').addClass('disabled');

  } else {
    //$('#btnSaveChanges').addClass('btn-light d-none').removeClass('btn-primary');
    $('#btnUndo').addClass('disabled');
    $('#editFooter').addClass('d-none');

    $('#editSectionPanelGroup').removeClass('changes');
    $('#btnPublish').removeClass('disabled');
  }
});

// edit select
$('[data-edit="select"]').each(function(){
  var val = $(this).find('option[selected]').attr('value');
  $(this).attr('data-original-value', val);
});

$('[data-edit="select"]').on('change', function(){
  var oval = $(this).attr('data-original-value');
  if($(this).val() != oval) {
    //$('#btnSaveChanges').removeClass('btn-light d-none').addClass('btn-primary');
    $('#btnUndo').removeClass('disabled');
    $('#editFooter').removeClass('d-none');

    $('#editSectionPanelGroup').addClass('changes');
    $('#btnPublish').addClass('disabled');

  } else {
    //$('#btnSaveChanges').addClass('btn-light d-none').removeClass('btn-primary');
    $('#btnUndo').addClass('disabled');
    $('#editFooter').addClass('d-none');

    $('#editSectionPanelGroup').removeClass('changes');
    $('#btnPublish').removeClass('disabled');
  }
});

// apply save changes
$('#btnApplySaveChanges').on('click', function(e) {
  $('#editSectionPanelGroup').removeClass('changes');
  $('#btnPublish').removeClass('disabled');
});

// add new meta tag
$('#btnNewTag').on('click', function(e){
  e.preventDefault();

  $(this).siblings('.card').toggleClass('show');
});

$('.card-new-meta-tag .btn').on('click', function(e) {
  e.preventDefault();

  $('.card-new-meta-tag').removeClass('show');
});
