// =====================
// DECISION ENGINE + DYNAMIC DASHBOARD STATS
// =====================

// Farm profile data (realistic seed data)
const FARM_PROFILE = {
  activeCrops: 7,         // crops currently growing
  totalAcres: 12,         // total farm area
  diagnosesRun: 24,       // diagnoses done this season
  pestAlerts: 3,          // active pest/disease alerts
  irrigationsDue: 2,      // fields needing water today
  marketPrice: {          // ₹/quintal MSP rates
    rice: 2183,
    wheat: 2275,
    cotton: 6620,
    maize: 2090
  }
};

const DECISIONS = [
  {
    icon: '💊',
    title: 'Pesticide Application',
    action: 'Spray Mancozeb 75WP @ 2.5g/L',
    detail: 'High humidity detected. Fungal disease risk is high for rice and cotton crops. Preventive spray required.',
    deadline: 'Within 2 days',
    deadlineClass: 'deadline-urgent',
    priority: 'high'
  },
  {
    icon: '💧',
    title: 'Irrigation Schedule',
    action: 'Irrigate wheat fields tomorrow morning',
    detail: 'No rain forecast for 5 days. Temperature is 31°C. Wheat at tillering stage needs water urgently.',
    deadline: 'Tomorrow 6-9 AM',
    deadlineClass: 'deadline-urgent',
    priority: 'high'
  },
  {
    icon: '🌿',
    title: 'Fertilizer Application',
    action: 'Apply Urea 25 kg/acre to paddy',
    detail: 'Paddy crop is 30 days old and at tillering stage. Top-dress nitrogen for maximum tiller development.',
    deadline: 'Within 4 days',
    deadlineClass: 'deadline-soon',
    priority: 'medium'
  },
  {
    icon: '🐛',
    title: 'Pest Monitoring',
    action: 'Check cotton for bollworm eggs',
    detail: 'Pheromone trap catches exceeded threshold (8/trap/week). Inspect each plant for egg masses on leaves.',
    deadline: 'Today',
    deadlineClass: 'deadline-urgent',
    priority: 'high'
  },
  {
    icon: '🌱',
    title: 'Sowing Window',
    action: 'Prepare land for groundnut sowing',
    detail: 'Monsoon onset expected in 10 days. This is the ideal time to prepare fields for Kharif groundnut.',
    deadline: 'Next 10 days',
    deadlineClass: 'deadline-soon',
    priority: 'medium'
  },
  {
    icon: '🧪',
    title: 'Soil Testing',
    action: 'Collect soil sample for testing',
    detail: 'Last soil test was over 2 years ago. Soil pH and nutrient levels should be checked before next season.',
    deadline: 'This week',
    deadlineClass: 'deadline-ok',
    priority: 'low'
  }
];

// ---- DYNAMIC STATS ----
function initDashboardStats() {
  // Active Crops — from profile
  animateCounter('activeCropsStat', FARM_PROFILE.activeCrops);

  // Irrigation status set by weather.js after load — set default here
  const irrEl = document.getElementById('irrigationStatus');
  if (irrEl && irrEl.textContent === 'Good') {
    irrEl.textContent = FARM_PROFILE.irrigationsDue + ' Due';
  }
}

// Smooth animated counter
function animateCounter(id, target, duration = 1000) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = 0;
  const step = target / (duration / 16);
  let current = start;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

// ---- RENDER FUNCTIONS ----
function renderDashDecisions() {
  const list = document.getElementById('dashDecisionList');
  if (!list) return;
  list.innerHTML = '';
  DECISIONS.slice(0, 3).forEach(d => {
    const pClass = d.priority === 'high' ? 'priority-high' : d.priority === 'medium' ? 'priority-medium' : 'priority-low';
    list.innerHTML += `
      <div class="decision-item">
        <div class="decision-priority ${pClass}">${d.priority.toUpperCase()}</div>
        <div>
          <div class="decision-text">${d.icon} ${d.action}</div>
          <div class="decision-time">⏰ ${d.deadline}</div>
        </div>
      </div>`;
  });
}

function renderFullDecisions() {
  const grid = document.getElementById('decisionsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  DECISIONS.forEach(d => {
    grid.innerHTML += `
      <div class="decision-card-full">
        <div class="dc-icon">${d.icon}</div>
        <div class="dc-title">${d.title}</div>
        <div class="dc-action">👉 ${d.action}</div>
        <div class="dc-detail">${d.detail}</div>
        <span class="dc-deadline ${d.deadlineClass}">⏰ ${d.deadline}</span>
      </div>`;
  });
}

function renderAlerts() {
  const list = document.getElementById('alertsList');
  if (!list) return;
  const alerts = [
    { type:'danger', text:'🔴 High bollworm activity in cotton — spray within 48 hours' },
    { type:'warning', text:'🟡 Rain expected Wednesday — skip irrigation Tuesday' },
    { type:'warning', text:'🟡 Fungal disease risk HIGH due to humidity (72%)' },
    { type:'info', text:'🔵 PM-KISAN next installment due this month — check your bank' },
    { type:'info', text:'🔵 MSP for paddy: ₹2,183/quintal · Wheat: ₹2,275/quintal' }
  ];
  list.innerHTML = '';
  alerts.forEach(a => {
    list.innerHTML += `<div class="alert-item ${a.type}">${a.text}</div>`;
  });

  const warnCount = alerts.filter(a => a.type !== 'info').length;
  const countEl = document.getElementById('alertCount');
  const statEl = document.getElementById('alertCountStat');
  if (countEl) countEl.textContent = warnCount;
  // Animate the alerts stat card counter
  animateCounter('alertCountStat', warnCount, 800);
}

