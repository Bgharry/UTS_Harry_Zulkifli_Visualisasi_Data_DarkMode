
const titleText = "Tren Penggunaan Media Sosial Global / Global Social Media Trends (2015–2024)";
const titleEl = document.getElementById('title');
let i = 0;
function typeTitle(){
  if(i <= titleText.length){
    titleEl.innerHTML = '<span class="typing">'+titleText.slice(0,i)+'</span>';
    i++;
    setTimeout(typeTitle, 22);
  } else {
    titleEl.innerHTML = titleText;
  }
}
typeTitle();

const yearSelect = document.getElementById('yearSelect');
DATA.years.forEach((y, idx) => {
  const opt = document.createElement('option');
  opt.value = idx;
  opt.text = y;
  yearSelect.appendChild(opt);
});
yearSelect.value = DATA.years.length - 1;

const lineCtx = document.getElementById('lineChart').getContext('2d');
const barCtx = document.getElementById('barChart').getContext('2d');
const pieCtx = document.getElementById('pieChart').getContext('2d');

const totalPerYear = DATA.years.map((y, idx) => {
  let s = 0; for(const p of Object.keys(DATA.platforms)) s += DATA.platforms[p][idx]; return s;
});

const sharedOptions = {
  responsive:true,
  maintainAspectRatio:false,
  animation: {duration:600, easing:'easeOutCubic'},
  plugins: {
    legend: { labels: { color: '#d7fff0' } },
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.85)',
      titleColor: '#baffd7',
      bodyColor: '#e6ffe9',
      padding:10,
      borderColor: 'rgba(0,255,136,0.08)',
      borderWidth:1,
      boxPadding:6,
      callbacks: {}
    }
  },
  scales: {
    x: { ticks: { color: '#a7eec0' }, grid: { color: 'rgba(255,255,255,0.03)' } },
    y: { ticks: { color: '#a7eec0' }, grid: { color: 'rgba(255,255,255,0.03)' } }
  }
};

const lineChart = new Chart(lineCtx, {
  type:'line',
  data:{
    labels: DATA.years,
    datasets:[{label:'Total Pengguna (juta)', data: totalPerYear, borderColor:'#00ff88', backgroundColor:'rgba(0,255,136,0.08)', fill:true, tension:0.3, pointRadius:3, pointBackgroundColor:'#00ff88'}]
  },
  options: Object.assign({}, sharedOptions, { plugins: { title:{display:true, text:'Pertumbuhan Total Pengguna Media Sosial (2015–2024)', color:'#d7ffd9'} } })
});

function barDataForYear(idx){
  const keys = Object.keys(DATA.platforms);
  const values = keys.map(k => DATA.platforms[k][idx]);
  return {labels: keys, values: values};
}

let barInfo = barDataForYear(DATA.years.length-1);
const barChart = new Chart(barCtx, {
  type:'bar',
  data:{ labels: barInfo.labels, datasets:[{label:'Juta Pengguna', data: barInfo.values, backgroundColor:['#00ff88','#2ed6c6','#3aa0ff','#2bb7ff','#6be08b']}] },
  options: Object.assign({}, sharedOptions, { plugins: { title:{display:true, text:'Jumlah Pengguna per Platform (tahun terpilih)', color:'#d7ffd9'}, tooltip: { callbacks: {
    label: function(ctx){ return ctx.parsed.y + ' juta (' + DATA.years[yearSelect.value] + ')'; }
  } } }, scales: { y: { beginAtZero:true } } })
});

let pieChart = new Chart(pieCtx, {
  type:'pie',
  data:{ labels: barInfo.labels, datasets:[{data: barInfo.values, backgroundColor:['#00ff88','#2ed6c6','#3aa0ff','#2bb7ff','#6be08b']}] },
  options: Object.assign({}, sharedOptions, { plugins: { title:{display:true, text:'Proporsi Pengguna Global per Platform (tahun terpilih)', color:'#d7ffd9'}, tooltip: { callbacks: { label: function(ctx){ const v = ctx.parsed; const total = ctx.chart._metasets[ctx.datasetIndex].total; const pct = total?((v/total)*100).toFixed(1):0; return ctx.label + ': ' + v + ' juta (' + pct + '%) - ' + DATA.years[yearSelect.value]; } } } }, legend:{ position:'right' } })
});

function updateAll(idx){
  const labels = DATA.years.slice(0, idx+1);
  lineChart.data.labels = labels;
  lineChart.data.datasets[0].data = totalPerYear.slice(0, idx+1);
  lineChart.update();

  const info = barDataForYear(idx);
  barChart.data.labels = info.labels;
  barChart.data.datasets[0].data = info.values;
  barChart.update();

  pieChart.data.labels = info.labels;
  pieChart.data.datasets[0].data = info.values;
  pieChart.update();
}

updateAll(parseInt(yearSelect.value));

yearSelect.addEventListener('change', (e) => {
  const idx = parseInt(e.target.value);
  updateAll(idx);
});
