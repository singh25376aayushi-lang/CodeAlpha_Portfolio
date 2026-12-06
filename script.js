// Typing Role Animation
const roles = ['Frontend Developer', 'Java DSA Practitioner', 'B.Tech CSE (AI) Student'];
let roleIdx = 0, charIdx = 0, deleting = false;
const typingEl = document.getElementById('typing-text');

function runTyping() {
  const current = roles[roleIdx];
  typingEl.textContent = deleting
    ? current.substring(0, charIdx--)
    : current.substring(0, charIdx++);

  if (!deleting && charIdx > current.length) {
    deleting = true;
    setTimeout(runTyping, 1400);
    return;
  }
  if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
  }
  setTimeout(runTyping, deleting ? 45 : 85);
}
runTyping();

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('ayushi_portfolio_theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
themeBtn.textContent = savedTheme === 'dark' ? '☀' : '🌙';

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('ayushi_portfolio_theme', next);
  themeBtn.textContent = next === 'dark' ? '☀' : '🌙';
});

// Mobile Menu
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('show');
});

// Interactive Terminal Shell
const terminalForm = document.getElementById('terminal-form');
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const commands = {
  help: 'Available commands: about, skills, projects, education, contact, clear',
  about: 'Ayushi Singh — 3rd-year B.Tech CSE (AI) student at Galgotias University & Frontend Intern at CodeAlpha.',
  skills: 'Java (DSA), HTML5, CSS3 (Grid/Flexbox), JavaScript (ES6+), Python, SQL, Git & GitHub.',
  projects: '1. QuantumCalc Pro (Scientific Calculator) | 2. PixelVault Studio (Image Gallery) | 3. Developer Portfolio',
  education: 'B.Tech CSE (AI) @ Galgotias University (2025–2028) | Diploma in IT @ Govt. Girls Polytechnic Ballia (77.89%)',
  contact: 'Email: singh25376aayushi@gmail.com | LinkedIn: /in/ayushi-singh-799aa7326 | GitHub: @singh25376aayushi-lang'
};

terminalForm.addEventListener('submit', e => {
  e.preventDefault();
  const raw = terminalInput.value.trim();
  const cmd = raw.toLowerCase();
  if (!cmd) return;

  if (cmd === 'clear') {
    terminalOutput.innerHTML = '';
    terminalInput.value = '';
    return;
  }

  const response = commands[cmd] || `Command not found: "${raw}". Type "help" for available commands.`;
  terminalOutput.innerHTML += `
    <p><span class="t-prompt">➜ ~</span> <span class="t-cmd">${raw}</span></p>
    <p class="t-res">${response}</p>
  `;
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
  terminalInput.value = '';
});

// Skill Filters
document.querySelectorAll('#skill-filters .pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('#skill-filters .active').classList.remove('active');
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.skill-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.cat !== filter);
    });
  });
});

// Project Architecture Modal
const archData = {
  calc: {
    title: 'QuantumCalc Pro — System Architecture',
    desc: 'Built without external math libraries to ensure clean parsing and zero-latency state updates.',
    repo: 'https://github.com/singh25376aayushi-lang/CodeAlpha_Calculator',
    points: [
      'Custom expression sanitizer converting visual operators (×, ÷, √, ^) into safe JS math evaluations.',
      'Angle mode state flag dynamically switching trigonometric inputs between Degrees and Radians.',
      'Persistent calculation history tape synchronized with browser localStorage (up to 25 recent entries).'
    ]
  },
  gallery: {
    title: 'PixelVault Studio — System Architecture',
    desc: 'Data-driven media browser designed around modular DOM rendering and responsive CSS layouts.',
    repo: 'https://github.com/singh25376aayushi-lang/CodeAlpha_ImageGallery',
    points: [
      'Centralized media state filtered simultaneously by category tabs, favorites toggle, and live search.',
      'Instant CSS class switching between uniform Grid and multi-column Masonry layouts.',
      'Full-screen Lightbox controller supporting zoom scaling, interval slideshow, and keyboard events.'
    ]
  },
  portfolio: {
    title: 'Personal Developer Portfolio — Architecture',
    desc: 'Single-page responsive portfolio engineered for recruiters and GitHub Pages hosting.',
    repo: 'https://github.com/singh25376aayushi-lang/CodeAlpha_Portfolio',
    points: [
      'Interactive command-line shell simulating terminal queries for profile metadata.',
      'CSS Custom Properties architecture enabling instant Dark/Light theme switching.',
      'Built-in print stylesheet (@media print) allowing one-click PDF resume generation.'
    ]
  }
};

const archModal = document.getElementById('arch-modal');
document.querySelectorAll('.details-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const info = archData[btn.dataset.project];
    document.getElementById('arch-title').textContent = info.title;
    document.getElementById('arch-desc').textContent = info.desc;
    document.getElementById('arch-repo-link').href = info.repo;
    document.getElementById('arch-points').innerHTML = info.points.map(p => `<li>${p}</li>`).join('');
    archModal.classList.add('open');
  });
});

document.getElementById('arch-close').addEventListener('click', () => archModal.classList.remove('open'));
archModal.addEventListener('click', e => { if (e.target === archModal) archModal.classList.remove('open'); });

// Resume Modal
const resumeModal = document.getElementById('resume-modal');
document.getElementById('resume-open-btn').addEventListener('click', () => resumeModal.classList.add('open'));
document.getElementById('resume-close').addEventListener('click', () => resumeModal.classList.remove('open'));
resumeModal.addEventListener('click', e => { if (e.target === resumeModal) resumeModal.classList.remove('open'); });

// Copy Email & Mailto Form
document.getElementById('copy-email-btn').addEventListener('click', e => {
  navigator.clipboard.writeText('singh25376aayushi@gmail.com');
  e.target.textContent = 'Copied!';
  setTimeout(() => (e.target.textContent = 'Copy'), 1800);
});

document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  const subject = encodeURIComponent(document.getElementById('sender-subject').value.trim());
  const body = encodeURIComponent(`Hi Ayushi,\n\n${document.getElementById('sender-msg').value.trim()}\n\nRegards,\n${name}`);
  window.location.href = `mailto:singh25376aayushi@gmail.com?subject=${subject}&body=${body}`;
});