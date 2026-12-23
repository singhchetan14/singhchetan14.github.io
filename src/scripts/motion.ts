/** Scroll reveals, plus a fallback for browsers without scroll-driven CSS animation (Firefox, older iPhones). */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

  if (!CSS.supports('animation-timeline: scroll()')) {
    const stages = [...document.querySelectorAll<HTMLElement>('.stage')];
    const leaving = [...document.querySelectorAll<HTMLElement>('.leave')];
    const strip = document.querySelector<HTMLElement>('.melt');
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    let queued = false;
    addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const p = clamp(scrollY / (innerHeight * 0.9));
        leaving.forEach((el) => { const r = el.getBoundingClientRect(); el.style.opacity = String(1 - clamp((198 - r.top) / (198 + r.height * 0.3))); });
        if (strip) strip.style.setProperty('--melt', String(clamp((384 - strip.getBoundingClientRect().top) / 384)));
        stages.forEach((s) => { s.style.transform = `scale(${1 + p * 0.45})`; });
      });
    }, { passive: true });
  }
}
