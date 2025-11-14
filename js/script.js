"use strict";
(function markActiveLink(){
  const links = document.querySelectorAll('.main-nav .nav-link');
  const pathname = location.pathname.split("/").pop(); // Dateiname der aktuellen Seite
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pathname || (href === "index.html" && (pathname === "" || pathname === "index.html"))) {
      link.classList.add('active');
    }
  });
})();


(function calorieCalculator(){
  const btn = document.getElementById('calcBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const wEl = document.getElementById('gewicht');
    const hEl = document.getElementById('dauer');
    const factorEl = document.getElementById('anstrengung');
    const out = document.getElementById('calcResult');

    const w = parseFloat(wEl.value);
    const h = parseFloat(hEl.value);
    const f = parseFloat(factorEl.value);

    if (!w || !h || isNaN(w) || isNaN(h)) {
      out.textContent = "Bitte Gewicht und Dauer richtig eintragen.";
      out.style.color = "crimson";
      return;
    }

    const kcal = Math.round(w * h * f);
    out.style.color = "black";
    out.textContent = `Geschätzter Kalorienverbrauch: ${kcal} kcal.`;
  });
})();

/* Kontaktformular*/
(function contactFormHandler(){
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    const subject = document.getElementById('cfSubject').value.trim();
    const message = document.getElementById('cfMessage').value.trim();
    const result = document.getElementById('submitResult');

    if (!name || !email || !message) {
      result.textContent = "Bitte fülle Name, E-Mail und Nachricht aus.";
      result.style.color = "crimson";
      return;
    }

    result.style.color = "green";
    result.innerHTML = `<strong>Danke, ${escapeHtml(name)}!</strong><br>
      Deine Nachricht wurde gesendet.<br>
    form.reset();
  });

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, function(m){
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]);
    });
  }
})();
