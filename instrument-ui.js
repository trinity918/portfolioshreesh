// Native radio groups render and navigate every plate without JavaScript.
// The enhanced network lens filters edges in place as its threshold changes.
(() => {
  const reveal = root => {
    const enhanced = '.ins-lens[hidden], .ins-zoom[hidden]';
    if (root instanceof Element && root.matches(enhanced)) root.hidden = false;
    root.querySelectorAll?.(enhanced).forEach(control => { control.hidden = false; });
    root.querySelectorAll?.('.ins-part').forEach(part => {
      part.setAttribute('role','button');
      part.setAttribute('tabindex','0');
      part.setAttribute('aria-pressed','false');
    });
  };
  reveal(document);
  const observer = new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) reveal(node);
  });
  observer.observe(document.documentElement, { subtree: true, childList: true });
  const parts = {
    fuselage: [1,'Framework · The shared experimental structure brings cryptographic operations, global aggregation and model evaluation together.'],
    wing: [2,'Precision study · The gap between competing scores is compared with estimated arithmetic error to investigate when a selection warrants higher-precision recomputation.'],
    engine: [2,'Adapter study · Encrypting trainable LoRA or QLoRA adapter parameters could reduce communication and cryptographic overhead. The research examines the effect on encrypted client selection.']
  };
  function inspect(part) {
    const key = part.dataset.part;
    const [stage, description] = parts[key];
    const plate = part.closest('.instrument');
    plate.querySelector('.ins-r'+stage).checked = true;
    const panel = plate.querySelector('.ins-p'+stage);
    const detail = panel.querySelector('.ins-part-detail');
    detail.hidden = false;
    detail.textContent = description;
    plate.querySelectorAll('.ins-part').forEach(item => {
      item.setAttribute('aria-pressed', String(panel.contains(item) && item.dataset.part === key));
    });
    panel.querySelector('[data-part="'+key+'"]').focus({preventScroll:true});
  }
  document.addEventListener('keydown', event => {
    const part = event.target.closest('.ins-part');
    if (part && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      inspect(part);
    }
  });
  document.addEventListener('click', event => {
    const part = event.target.closest('.ins-part');
    if (part) { inspect(part); return; }
    const button = event.target.closest('.ins-zoom');
    if (!button) return;
    const frame = button.closest('figure').querySelector('.ins-canvas');
    const enlarged = frame.classList.toggle('ins-enlarged');
    button.setAttribute('aria-pressed', String(enlarged));
    button.textContent = enlarged ? 'Fit diagram to screen' : 'Enlarge diagram';
    if (enlarged) {
      frame.tabIndex = 0;
      frame.setAttribute('role', 'region');
      frame.setAttribute('aria-label', 'Enlarged diagram. Scroll horizontally to inspect.');
      frame.focus({ preventScroll: true });
    } else {
      frame.removeAttribute('tabindex');
      frame.removeAttribute('role');
      frame.removeAttribute('aria-label');
      frame.scrollLeft = 0;
    }
  });
  document.addEventListener('input', event => {
    if (!event.target.matches('.ins-lens input')) return;
    const control = event.target;
    const figure = control.closest('figure');
    const threshold = Number(control.value);
    figure.querySelector('output').value = threshold + '%';
    figure.querySelectorAll('[data-link-weight]').forEach(link => {
      link.style.opacity = Number(link.dataset.linkWeight) >= threshold ? '1' : '0';
    });
  });
})();
