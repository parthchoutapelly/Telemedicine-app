// State management
let selectedSymptoms = [];
let selectedDoctor = null;
let selectedDate = null;
let selectedTime = null;

// Navigation
function navigateTo(screenId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  
  // Show target screen
  document.getElementById(screenId).classList.add('active');
  
  // Update nav bar active state
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Find and activate corresponding nav item
  const navMap = {
    'home-screen': 0,
    'doctors-screen': 1,
    'records-screen': 2,
    'profile-screen': 3
  };
  
  if (navMap[screenId] !== undefined) {
    document.querySelectorAll('.nav-item')[navMap[screenId]].classList.add('active');
  }
  
  // Scroll to top
  window.scrollTo(0, 0);
}

// Symptom Checker
function toggleSymptom(element) {
  const symptom = element.dataset.symptom;
  
  if (element.classList.contains('selected')) {
    element.classList.remove('selected');
    selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
  } else {
    element.classList.add('selected');
    selectedSymptoms.push(symptom);
  }
  
  // Show assessment if symptoms selected
  if (selectedSymptoms.length > 0) {
    showAIAssessment();
  } else {
    hideAIAssessment();
  }
}

function showAIAssessment() {
  const assessmentBox = document.getElementById('ai-assessment');
  const tipsBox = document.getElementById('self-care-tips');
  const connectBtn = document.getElementById('connect-doctor-btn');
  const assessmentText = document.getElementById('assessment-text');
  const tipsList = document.getElementById('tips-list');
  
  // Generate assessment based on symptoms
  let assessment = '';
  let tips = [];
  
  if (selectedSymptoms.includes('fever') && selectedSymptoms.includes('headache')) {
    assessment = 'Based on your symptoms (fever + headache), this could be viral fever or flu. Recommended to consult a doctor for proper diagnosis.';
    tips = [
      'Rest and stay hydrated',
      'Monitor temperature regularly',
      'Avoid cold foods and drinks',
      'Take steam inhalation if congested'
    ];
  } else if (selectedSymptoms.includes('cough')) {
    assessment = 'Persistent cough could indicate various conditions. Please consult a doctor if it lasts more than a week.';
    tips = [
      'Drink warm water with honey',
      'Avoid cold and dry environments',
      'Use a humidifier if possible'
    ];
  } else {
    assessment = `You've selected ${selectedSymptoms.length} symptom(s). Our AI suggests consulting with a doctor for accurate diagnosis.`;
    tips = [
      'Keep track of your symptoms',
      'Stay hydrated',
      'Get adequate rest'
    ];
  }
  
  assessmentText.textContent = assessment;
  
  // Clear and populate tips
  tipsList.innerHTML = '';
  tips.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tipsList.appendChild(li);
  });
  
  // Show elements with animation
  assessmentBox.style.display = 'block';
  tipsBox.style.display = 'block';
  connectBtn.style.display = 'block';
}

function hideAIAssessment() {
  document.getElementById('ai-assessment').style.display = 'none';
  document.getElementById('self-care-tips').style.display = 'none';
  document.getElementById('connect-doctor-btn').style.display = 'none';
}

// Doctor Selection
function selectDoctor(element) {
  const doctorName = element.querySelector('h3').textContent;
  const doctorSpecialty = element.querySelector('.doctor-specialty').textContent;
  const doctorInitials = element.querySelector('.doctor-avatar').textContent;
  const avatarBg = element.querySelector('.doctor-avatar').style.background;
  
  selectedDoctor = {
    name: doctorName,
    specialty: doctorSpecialty,
    initials: doctorInitials,
    avatarBg: avatarBg
  };
  
  // Update booking screen
  document.getElementById('booking-doctor-name').textContent = doctorName;
  document.getElementById('booking-doctor-specialty').textContent = doctorSpecialty;
  const avatarElement = document.getElementById('booking-doctor-avatar');
  avatarElement.textContent = doctorInitials;
  avatarElement.style.background = avatarBg;
  
  // Navigate to booking
  navigateTo('booking-screen');
}

function searchDoctors(query) {
  const doctors = document.querySelectorAll('.doctor-card');
  const lowerQuery = query.toLowerCase();
  
  doctors.forEach(doctor => {
    const name = doctor.dataset.name.toLowerCase();
    const specialty = doctor.dataset.specialty.toLowerCase();
    
    if (name.includes(lowerQuery) || specialty.includes(lowerQuery)) {
      doctor.style.display = 'flex';
    } else {
      doctor.style.display = 'none';
    }
  });
}

// Booking
function selectDate(element) {
  document.querySelectorAll('.date-card').forEach(card => {
    card.classList.remove('active');
  });
  element.classList.add('active');
  selectedDate = element.dataset.date;
}

function selectTime(element) {
  document.querySelectorAll('.time-slot').forEach(slot => {
    slot.classList.remove('active');
  });
  element.classList.add('active');
  selectedTime = element.dataset.time;
}

function confirmBooking() {
  const description = document.getElementById('appointment-description').value;
  
  if (!selectedDoctor || !selectedDate || !selectedTime) {
    showToast('Please select date and time', 'error');
    return;
  }
  
  // Simulate booking
  const dateObj = new Date(selectedDate);
  const dateStr = dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  
  showToast(`✅ Appointment confirmed with ${selectedDoctor.name} on ${dateStr} at ${selectedTime}`, 'success');
  
  // Navigate to home after 2 seconds
  setTimeout(() => {
    navigateTo('home-screen');
  }, 2000);
}

// Records
function searchRecords(query) {
  const records = document.querySelectorAll('.health-record');
  const lowerQuery = query.toLowerCase();
  
  records.forEach(record => {
    const keywords = record.dataset.keywords.toLowerCase();
    const title = record.querySelector('.record-title').textContent.toLowerCase();
    
    if (keywords.includes(lowerQuery) || title.includes(lowerQuery)) {
      record.classList.remove('hidden');
    } else {
      record.classList.add('hidden');
    }
  });
}

function downloadRecords() {
  showToast('📥 Downloading records as PDF...', 'success');
  
  // Simulate download
  setTimeout(() => {
    showToast('✅ Records downloaded successfully!', 'success');
  }, 1500);
}

// Medicines
function markTaken(button) {
  const card = button.closest('.reminder-card');
  card.style.opacity = '0.5';
  button.textContent = '✓ Taken';
  button.disabled = true;
  button.style.pointerEvents = 'none';
  
  showToast('✓ Medicine marked as taken', 'success');
}

// Profile Settings
function toggleNotifications() {
  const toggle = document.getElementById('notifications-toggle').querySelector('.toggle-switch');
  toggle.classList.toggle('active');
  
  const isActive = toggle.classList.contains('active');
  showToast(isActive ? '🔔 Notifications enabled' : '🔕 Notifications disabled');
}

function toggleOfflineMode() {
  const toggle = document.getElementById('offline-toggle').querySelector('.toggle-switch');
  toggle.classList.toggle('active');
  
  const isActive = toggle.classList.contains('active');
  showToast(isActive ? '✈️ Offline mode enabled' : '📡 Offline mode disabled');
}

// Toast Notifications
function showToast(message, type = 'default') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast show';
  
  if (type === 'success') {
    toast.classList.add('success');
  } else if (type === 'error') {
    toast.classList.add('error');
  }
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.className = 'toast';
    }, 300);
  }, 3000);
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  console.log('Nabha Rural Telemedicine App Loaded');
  
  // Set initial time
  updateTime();
  setInterval(updateTime, 60000); // Update every minute
});

function updateTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const timeStr = `${hours}:${minutes.toString().padStart(2, '0')}`;
  
  document.querySelectorAll('.time').forEach(el => {
    el.textContent = timeStr;
  });
}

// Simulate real-time features
setInterval(() => {
  // Update device readings randomly
  const tempReading = document.getElementById('temp-reading');
  const bpReading = document.getElementById('bp-reading');
  
  if (tempReading) {
    const temp = (98 + Math.random() * 2).toFixed(1);
    tempReading.textContent = `${temp}°F`;
  }
  
  if (bpReading) {
    const systolic = Math.floor(115 + Math.random() * 10);
    const diastolic = Math.floor(75 + Math.random() * 10);
    bpReading.textContent = `${systolic}/${diastolic}`;
  }
}, 5000);

// Call timer simulation
let callSeconds = 503; // 8:23
setInterval(() => {
  const timerEl = document.getElementById('call-timer');
  if (timerEl && document.getElementById('video-screen').classList.contains('active')) {
    callSeconds++;
    const minutes = Math.floor(callSeconds / 60);
    const seconds = callSeconds % 60;
    timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
}, 1000);