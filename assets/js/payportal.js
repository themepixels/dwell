'use strict'

$('.nav-item-reports .nav-link').addClass('active');

var flot1 = $.plot('#flotChart1', [{
  data: [[0,16],[1,18],[2,15],[3,16],[4,17],[5,18],[6,17],[7,18],[8,16],[9,17],[10,19],[11,21],[12,21]],
  color: '#ea4236'
},{
  data: [[0,20],[1,25],[2,23],[3,21],[4,20],[5,28],[6,27],[7,26],[8,24],[9,23],[10,22],[11,21],[12,25]],
  color: '#4285f4'
}], {
  series: {
    shadowSize: 0,
    lines: {
      show: true,
      lineWidth: 1.5,
      fill: false
    }
  },
  grid: {
    borderWidth: 0,
    aboveData: true
  },
  yaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    max: 30,
    tickSize: 10,
    ticks: [[0,0],[10,'10000'],[20,'20000'],[30,'30000']]
  },
  xaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    tickSize: 2,
    ticks: [[0,'Jan 1,2022'],[2,'Mar 1,2022'],[4,'May 1,2022'],[6,'Jul 1,2022'],[8,'Sep 1,2022'],[10,'Nov 1,2022']]
  }
});

var flot2 = $.plot('#flotChart2', [{
  data: [[0,35],[1,38],[2,35],[3,36],[4,37],[5,38],[6,37],[7,38],[8,36],[9,37],[10,39],[11,31]],
  color: '#ea4236'
},{
  data: [[0,25],[1,28],[2,25],[3,26],[4,27],[5,28],[6,27],[7,28],[8,26],[9,27],[10,29],[11,21]],
  color: '#0168fa'
}], {
  series: {
    shadowSize: 0,
    bars: {
      show: true,
      align: 'center',
      lineWidth: 0,
      barWidth: .5,
      fill: 1
    }
  },
  grid: {
    borderWidth: 0,
    aboveData: true
  },
  yaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    max: 50,
    tickSize: 10,
    ticks: [[0,0],[10,'$50,000'],[20,'$100,000'],[30,'$150,000'],[40,'$200,000'],[50,'$250,000']]
  },
  xaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    tickSize: 2,
    ticks: [[0,'Jan 1,2022'],[1,'Feb 1,2022'],[2,'Mar 1,2022'],[3,'Apr 1,2022'],[4,'May 1,2022'],[5,'Jun 1,2022'],[6,'Jul 1,2022'],[7,'Aug 1,2022'],[8,'Sep 1,2022'],[9,'Oct 1,2022'],[10,'Nov 1,2022'],[11,'Dec 1,2022']]
  }
});

var flot3 = $.plot('#flotChart3', [{
  data: [[0,38],[1,41],[2,38],[3,39],[4,40],[5,41],[6,40],[7,41],[8,39],[9,40],[10,42],[11,35]],
  color: '#24ba7b'
},{
  data: [[0,37],[1,40],[2,37],[3,38],[4,39],[5,40],[6,39],[7,40],[8,38],[9,39],[10,41],[11,34]],
  color: '#ffc107'
},{
  data: [[0,35],[1,38],[2,35],[3,36],[4,37],[5,38],[6,37],[7,38],[8,36],[9,37],[10,39],[11,31]],
  color: '#ea4236'
},{
  data: [[0,25],[1,28],[2,25],[3,26],[4,27],[5,28],[6,27],[7,28],[8,26],[9,27],[10,29],[11,21]],
  color: '#0168fa'
}], {
  series: {
    shadowSize: 0,
    bars: {
      show: true,
      align: 'center',
      lineWidth: 0,
      barWidth: .5,
      fill: 1
    }
  },
  grid: {
    borderWidth: 0,
    aboveData: true
  },
  yaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    max: 50,
    tickSize: 10,
    ticks: [[0,0],[10,'$50,000'],[20,'$100,000'],[30,'$150,000'],[40,'$200,000'],[50,'$250,000']]
  },
  xaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    tickSize: 2,
    ticks: [[0,'Jan 1,2022'],[1,'Feb 1,2022'],[2,'Mar 1,2022'],[3,'Apr 1,2022'],[4,'May 1,2022'],[5,'Jun 1,2022'],[6,'Jul 1,2022'],[7,'Aug 1,2022'],[8,'Sep 1,2022'],[9,'Oct 1,2022'],[10,'Nov 1,2022'],[11,'Dec 1,2022']]
  }
});

var flot4 = $.plot('#flotChart4', [{
  data: [[0,37],[1,40],[2,37],[3,38],[4,0],[5,0],[6,0],[7,34],[8,35],[9,39],[10,41],[11,34]],
  color: '#ffc107'
},{
  data: [[0,30],[1,33],[2,30],[3,31],[4,37],[5,38],[6,37],[7,0],[8,31],[9,32],[10,34],[11,26]],
  color: '#ea4236'
},{
  data: [[0,25],[1,28],[2,25],[3,26],[4,27],[5,28],[6,27],[7,28],[8,26],[9,27],[10,29],[11,21]],
  color: '#0168fa'
}], {
  series: {
    shadowSize: 0,
    bars: {
      show: true,
      align: 'center',
      lineWidth: 0,
      barWidth: .5,
      fill: 1
    }
  },
  grid: {
    borderWidth: 0,
    aboveData: true
  },
  yaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    max: 50,
    tickSize: 10,
    ticks: [[0,0],[10,'$50,000'],[20,'$100,000'],[30,'$150,000'],[40,'$200,000'],[50,'$250,000']]
  },
  xaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    tickSize: 2,
    ticks: [[0,'Jan 1,2022'],[1,'Feb 1,2022'],[2,'Mar 1,2022'],[3,'Apr 1,2022'],[4,'May 1,2022'],[5,'Jun 1,2022'],[6,'Jul 1,2022'],[7,'Aug 1,2022'],[8,'Sep 1,2022'],[9,'Oct 1,2022'],[10,'Nov 1,2022'],[11,'Dec 1,2022']]
  }
});

var flot5 = $.plot('#flotChart5', [{
  data: [[0,30],[1,33],[2,30],[3,31],[4,37],[5,38],[6,37],[7,32],[8,31],[9,32],[10,34],[11,26]],
  color: '#ea4236'
},{
  data: [[0,25],[1,28],[2,25],[3,26],[4,27],[5,28],[6,27],[7,28],[8,26],[9,27],[10,29],[11,21]],
  color: '#0168fa'
}], {
  series: {
    shadowSize: 0,
    bars: {
      show: true,
      align: 'center',
      lineWidth: 0,
      barWidth: .5,
      fill: 1
    }
  },
  grid: {
    borderWidth: 0,
    aboveData: true
  },
  yaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    max: 50,
    tickSize: 10,
    ticks: [[0,0],[10,'$50,000'],[20,'$100,000'],[30,'$150,000'],[40,'$200,000'],[50,'$250,000']]
  },
  xaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    tickSize: 2,
    ticks: [[0,'Jan 1,2022'],[1,'Feb 1,2022'],[2,'Mar 1,2022'],[3,'Apr 1,2022'],[4,'May 1,2022'],[5,'Jun 1,2022'],[6,'Jul 1,2022'],[7,'Aug 1,2022'],[8,'Sep 1,2022'],[9,'Oct 1,2022'],[10,'Nov 1,2022'],[11,'Dec 1,2022']]
  }
});

var flot6 = $.plot('#flotChart6', [{
  data: [[0,30],[1,33],[2,30],[3,31],[4,37],[5,38],[6,37],[7,32],[8,31],[9,32],[10,34],[11,26]],
  color: '#ea4236'
},{
  data: [[0,25],[1,28],[2,25],[3,26],[4,27],[5,28],[6,27],[7,28],[8,26],[9,27],[10,29],[11,21]],
  color: '#0168fa'
}], {
  series: {
    shadowSize: 0,
    bars: {
      show: true,
      align: 'center',
      lineWidth: 0,
      barWidth: .6,
      fill: 1
    }
  },
  grid: {
    borderWidth: 0,
    aboveData: true
  },
  yaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    max: 50,
    tickSize: 10,
    ticks: [[0,0],[10,'$50,000'],[20,'$100,000'],[30,'$150,000'],[40,'$200,000'],[50,'$250,000']]
  },
  xaxis: {
    show: true,
    color: 'rgba(65,80,95,.1)',
    tickSize: 2,
    ticks: [[0,'Jan 1,2022'],[1,'Feb 1,2022'],[2,'Mar 1,2022'],[3,'Apr 1,2022'],[4,'May 1,2022'],[5,'Jun 1,2022'],[6,'Jul 1,2022'],[7,'Aug 1,2022'],[8,'Sep 1,2022'],[9,'Oct 1,2022'],[10,'Nov 1,2022'],[11,'Dec 1,2022']]
  }
});


$.plot('#flotDonut', [
  { data: [[1,40]], color: '#4285f4'},
  { data: [[1,60]], color: '#ea4236'}
], {
  series: {
    pie: {
      innerRadius: 0.5,
      show: true
    }
  }
});
