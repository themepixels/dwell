document.querySelectorAll('.table-overview').forEach((table) => {
  table.querySelectorAll('th').forEach((th) => {
    th.addEventListener('mouseover', tableHover);
    th.addEventListener('mouseout', tableHover);
  });
});

function tableHover(e) {
  const trIndex = [...e.target.parentNode.parentNode.children].indexOf(e.target.parentNode);
  const thIndex = [...e.target.parentNode.children].indexOf(e.target);

  let colStart = 0;
  let thColspan = e.target.getAttribute('colspan')? parseInt(e.target.getAttribute('colspan')) : 0;

  if(trIndex == 0) {
    thColspan = (thColspan > 1) && thColspan - 1;

    e.target.parentNode.querySelectorAll('th').forEach((th, index) => {
      if(index < thIndex)
        colStart += th.getAttribute('colspan')? parseInt(th.getAttribute('colspan')) : 1;
    });
  }

  const table = e.target.closest('.table-overview');
  table.querySelectorAll('col').forEach((col, index) => {
    col.classList.remove('highlight');

    if(trIndex == 0) {
      if(index >= colStart && index <= (colStart + thColspan)) {
        if(e.type == 'mouseover') col.classList.add('highlight');
        else col.classList.remove('highlight');
      }
    }

    if(trIndex == 1) {
      if(index == (thIndex + 2)) {
        if(e.type == 'mouseover') col.classList.add('highlight');
        else col.classList.remove('highlight');
      }
    }
  });
}
