// Inject email with light obfuscation
(function(){
  const user = 'bhaiisthere';
  const site = 'gmail.com';
  const link = `<a href="mailto:${user}@${site}">${user}@${site}</a>`;
  const emailEl = document.getElementById('email');
  const emailFootEl = document.getElementById('email-foot');
  if (emailEl) emailEl.innerHTML = link;
  if (emailFootEl) emailFootEl.innerHTML = link;
})();

// Breathing cycle: smooth expand/contract with simple cues
const circle = document.getElementById('circle');
const cue = document.getElementById('cue');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const phaseEl = document.getElementById('phase');
const timerEl = document.getElementById('timer');

let timer = null, step = 0, tick = 0;
// 4‑4‑4‑4 box breathing
const steps = [
  { label: 'Breathe in…', scale: 1.45, dur: 4 },
  { label: 'Hold…',       scale: 1.45, dur: 4 },
  { label: 'Breathe out…',scale: 1.00, dur: 4 },
  { label: 'Hold…',       scale: 1.00, dur: 4 }
];

function setPhase(i){
  const s = steps[i];
  if (cue) cue.textContent = s.label;
  if (phaseEl) phaseEl.textContent = s.label;
  if (circle) circle.style.transform = `scale(${s.scale})`;
  tick = s.dur;
  if (timerEl) timerEl.textContent = `${tick}s`;
}
function loop(){
  tick--;
  if (timerEl) timerEl.textContent = `${tick}s`;
  if (tick <= 0){ step = (step + 1) % steps.length; setPhase(step); }
}

if (startBtn && stopBtn){
  startBtn.addEventListener('click', () => {
    if (timer) return;
    setPhase(step);
    timer = setInterval(loop, 1000);
  });
  stopBtn.addEventListener('click', () => {
    clearInterval(timer);
    timer = null; step = 0; tick = 0;
    if (cue) cue.textContent = 'Paused';
    if (phaseEl) phaseEl.textContent = '—';
    if (timerEl) timerEl.textContent = '0s';
    if (circle) circle.style.transform = 'scale(1)';
  });
}
