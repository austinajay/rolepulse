(function () {
  const SAVED_KEY = 'rolepulse_saved_roles';

  function getSaved() {
    try {
      return JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function setSaved(list) {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  }

  function toast(message, tone = 'cyan') {
    let wrap = document.getElementById('rp-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'rp-toast-wrap';
      wrap.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    const accent =
      tone === 'emerald'
        ? 'border-emerald-400/50 text-emerald-100'
        : tone === 'amber'
          ? 'border-amber-400/50 text-amber-100'
          : 'border-cyan-400/50 text-white';
    el.className = `pointer-events-auto px-4 py-2.5 rounded-xl bg-[#0B1221] border ${accent} text-sm font-medium shadow-xl transition-all duration-200 translate-y-2 opacity-0`;
    el.textContent = message;
    wrap.appendChild(el);
    requestAnimationFrame(() => {
      el.classList.remove('translate-y-2', 'opacity-0');
    });
    setTimeout(() => {
      el.classList.add('translate-y-2', 'opacity-0');
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  window.RolePulse = { getSaved, setSaved, toast };

  document.addEventListener('DOMContentLoaded', () => {
    // Smooth bookmark persistence on buttons with aria-label containing "Save" or "Bookmark"
    const saved = new Set(getSaved());
    document.querySelectorAll('button[aria-label*="Save" i], button[aria-label*="Bookmark" i]').forEach((btn, idx) => {
      const id = btn.dataset.roleId || btn.getAttribute('aria-label') || `role-${idx}`;
      if (saved.has(id)) {
        btn.setAttribute('aria-pressed', 'true');
        btn.classList.add('text-cyan-500');
      }
      btn.addEventListener('click', () => {
        const current = new Set(getSaved());
        if (current.has(id)) {
          current.delete(id);
          btn.setAttribute('aria-pressed', 'false');
          btn.classList.remove('text-cyan-500');
          toast('Removed from saved roles', 'amber');
        } else {
          current.add(id);
          btn.setAttribute('aria-pressed', 'true');
          btn.classList.add('text-cyan-500');
          toast('Saved to Candidate Workspace', 'emerald');
        }
        setSaved([...current]);
      });
    });
  });
})();
