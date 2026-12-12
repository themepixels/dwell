'use strict'

const pageGroup = document.getElementById('pageGroup');
if(pageGroup) generatePageNumber(pageGroup);

// Adding page number
function generatePageNumber(pageGroup) {
  const totalPage = pageGroup.children.length;

  pageGroup.querySelectorAll('.page').forEach((page, i) => {
    page.querySelector('.page-number').textContent = i + 1;
    page.querySelector('.total-number').textContent = totalPage;
  });
}

function showFields () {
  document.querySelectorAll('[data-id^="field-"]').forEach((el) => {
    el.style.background = 'indianred';
    el.textContent = el.getAttribute('data-id').replace('ield', '');
  });
}

function getURLParams(queryString = window.location.search) {
  const urlParams = new URLSearchParams(queryString);

  // mt-plus-addendum
  if(urlParams.get('subscription')) {
    document.getElementById('signingOptional').classList.remove('d-none');
  }

  // utility-billing-addendum
  if(urlParams.get('disabled')) {
    //console.log(urlParams.get('disabled'));
    const disabledUtils = urlParams.get('disabled').split('_');

    disabledUtils.forEach((value) => {
      const util = document.getElementById('util-' + value);

      util.querySelector('.input-method').textContent = 'N/A';
      util.querySelector('.input-dynamic').textContent = 'N/A';
    });
  }

  // debugging
  if (urlParams.get('show-fields')) {
    showFields();
  }
}
