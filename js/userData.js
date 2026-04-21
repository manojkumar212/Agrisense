// =====================
// USER DATA & DAY-WISE LOGIC
// =====================

let currentUser = null;
let farmProfile = null; // { crop: 'rice', sowingDate: '2026-03-01' }

document.addEventListener('DOMContentLoaded', async () => {
  // Setup Auth UI bindings
  document.getElementById('loginBtn')?.addEventListener('click', handleLogin);
  document.getElementById('registerBtn')?.addEventListener('click', handleRegister);
  document.getElementById('saveProfileBtn')?.addEventListener('click', saveProfile);
  
  // Check session
  try {
    const { session } = await window.getCurrentSession();
    if (session) {
      currentUser = session.user;
      await fetchFarmProfile();
      document.getElementById('auth-link').textContent = 'Logout';
      document.getElementById('auth-link').href = '#';
      document.getElementById('auth-link').addEventListener('click', async () => {
        await window.signOutUser();
        window.location.reload();
      });
    } else {
      console.log("No user session found. User is anonymous.");
      document.getElementById('auth-link').textContent = 'Login / Register';
      document.getElementById('auth-link').href = 'login.html';
    }
  } catch (e) {
    console.error("Supabase Auth Error: ", e);
  }
});

async function fetchFarmProfile() {
  // If we had tables: await supabase.from('profiles').select('*').eq('id', currentUser.id)
  // Since we don't have tables setup via SQL yet, we will mock it in LocalStorage for now,
  // but architect it so it's ready for Supabase tables once the user creates them.
  
  const localData = localStorage.getItem(`farm_profile_${currentUser.id}`);
  if (localData) {
    farmProfile = JSON.parse(localData);
    updateDashboardWithDayWiseData();
  } else {
    document.getElementById('profileModal').classList.remove('hidden');
  }
}

async function saveProfile() {
  const crop = document.getElementById('profileCrop').value;
  const sowingDate = document.getElementById('profileSowingDate').value;
  
  if (!crop || !sowingDate) {
    alert("Please fill all details");
    return;
  }
  
  farmProfile = { crop, sowingDate };
  
  // Future Supabase DB save:
  // await supabase.from('profiles').upsert({ id: currentUser.id, crop, sowingDate })
  
  localStorage.setItem(`farm_profile_${currentUser.id}`, JSON.stringify(farmProfile));
  document.getElementById('profileModal').classList.add('hidden');
  
  updateDashboardWithDayWiseData();
}

function updateDashboardWithDayWiseData() {
  if (!farmProfile) return;
  
  const today = new Date();
  const sowing = new Date(farmProfile.sowingDate);
  const diffTime = Math.abs(today - sowing);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const dayStr = \`Day \${diffDays} of \${farmProfile.crop.charAt(0).toUpperCase() + farmProfile.crop.slice(1)}\`;
  
  // Update dashboard subtitle
  const sub = document.getElementById('dash-subtitle');
  if (sub) {
    sub.innerHTML = \`<span style="color:#60a5fa; font-weight:bold;">\${dayStr}</span> | \${t('dashSubtitle')}\`;
  }
  
  // Generate Day-wise Action Plan for Decision Support
  generateDayWisePlan(farmProfile.crop, diffDays);
}

function generateDayWisePlan(crop, day) {
  // This logic ties into decisionEngine.js to inject specific day-wise tasks
  let tasks = [];
  
  if (crop === 'rice') {
    if (day < 20) tasks.push("Maintain 5cm standing water in the field.");
    if (day >= 20 && day <= 25) tasks.push("Time for first Urea top-dressing (25kg/acre).");
    if (day >= 40 && day <= 50) tasks.push("Drain water for 2-3 days to encourage tillering.");
    if (day >= 60 && day <= 70) tasks.push("Panicle initiation stage. Apply 25kg Urea + 25kg MOP.");
  } else if (crop === 'wheat') {
    if (day >= 20 && day <= 25) tasks.push("URGENT: Apply Crown Root Initiation irrigation. Do not skip!");
  }
  
  // We can push these tasks to the FARM_PROFILE in decisionEngine.js dynamically
  if (window.FARM_PROFILE) {
    window.FARM_PROFILE.decisions = tasks.map(t => ({
      title: \`Day \${day} Action\`,
      desc: t,
      priority: 'high',
      icon: '📅'
    }));
    
    if (window.renderFullDecisions) window.renderFullDecisions();
    if (window.renderDashDecisions) window.renderDashDecisions();
  }
}
