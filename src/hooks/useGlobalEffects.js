import { useEffect } from 'react';

export default function useGlobalEffects() {
  useEffect(() => {
    // scroll-based navbar background
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
      if (window.scrollY > 30) navbar && navbar.classList.add('solid');
      else navbar && navbar.classList.remove('solid');
    };
    window.addEventListener('scroll', onScroll);
    onScroll();

    // reveal on scroll
    const obs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    const observeAll = () => {
      document.querySelectorAll('.rv, .rv-l, .rv-r').forEach((el) => {
        // only observe items that haven't already been revealed
        if (!el.classList.contains('on')) obs.observe(el);
      });
    };
    observeAll();
    // re-run observation when the hash (page) changes so new content fades in
    window.addEventListener('hashchange', observeAll);

    // simple carousel helper
    const initSlider = ({ trackId, prevId, nextId, dotSelector, autoplay = false, interval = 5000 }) => {
      const track = document.getElementById(trackId);
      if (!track) return;
      const slides = Array.from(track.children);
      let index = 0;
      let timer;

      const getStep = () => {
        if (slides.length === 0) return 0;
        const first = slides[0];
        const style = getComputedStyle(track);
        const gap = parseFloat(style.gap) || 0;
        return first.getBoundingClientRect().width + gap;
      };

      const update = (i) => {
        index = (i + slides.length) % slides.length;
        const step = getStep();
        track.style.transform = `translateX(${ -index * step }px)`;
        if (dotSelector) {
          const dots = document.querySelectorAll(dotSelector);
          dots.forEach((d, di) => d.classList.toggle('on', di === index));
        }
      };

      const startAuto = () => {
        if (autoplay && slides.length > 1) {
          timer = setInterval(() => update(index + 1), interval);
        }
      };
      const stopAuto = () => {
        if (timer) clearInterval(timer);
      };

      if (prevId) document.getElementById(prevId)?.addEventListener('click', () => { update(index - 1); stopAuto(); startAuto(); });
      if (nextId) document.getElementById(nextId)?.addEventListener('click', () => { update(index + 1); stopAuto(); startAuto(); });
      if (dotSelector) {
        document.querySelectorAll(dotSelector).forEach((d, di) => {
          d.addEventListener('click', () => { update(di); stopAuto(); startAuto(); });
        });
      }

      update(0);
      startAuto();

      return stopAuto;
    };

    // hero slider (special because slides overlap)
    const hero = () => {
      const slides = document.querySelectorAll('.h-slide');
      const dots = document.querySelectorAll('.s-dot');
      if (slides.length === 0) return;
      let cur = 0;
      let timer;
      const show = (i) => {
        cur = (i + slides.length) % slides.length;
        slides.forEach((s, si) => s.classList.toggle('on', si === cur));
        dots.forEach((d, di) => d.classList.toggle('on', di === cur));
        restartProg();
      };
      const next = () => show(cur + 1);
      const prev = () => show(cur - 1);
      document.getElementById('hNext')?.addEventListener('click', next);
      document.getElementById('hPrev')?.addEventListener('click', prev);
      dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
      const prog = document.getElementById('sProg');
      const restartProg = () => {
        if (!prog) return;
        prog.classList.remove('run');
        // trigger reflow
        void prog.offsetWidth;
        prog.classList.add('run');
      };
      // add simple swipe support
      let startX = 0;
      const track = document.querySelector('.hero-wrap');
      if (track) {
        track.addEventListener('touchstart', (e) => {
          startX = e.touches[0].clientX;
        });
        track.addEventListener('touchend', (e) => {
          const dx = e.changedTouches[0].clientX - startX;
          if (dx > 40) prev();
          else if (dx < -40) next();
        });
      }
      show(0);
      timer = setInterval(next, 7000);
      return () => clearInterval(timer);
    };

    const cleanupHero = hero();
    // gallery and tour carousels with autoplay
    const cleanupGallery = initSlider({
      trackId: 'gsTrack', prevId: 'gPrev', nextId: 'gNext', dotSelector: '#gDots .g-dot',
      autoplay: true, interval: 5000
    });
    const cleanupTour = initSlider({
      trackId: 'tourTrack', prevId: 'tPrev', nextId: 'tNext', dotSelector: '#tourThumbs .t-thumb',
      autoplay: true, interval: 7000
    });

    // FAQ handling moved to Membership.jsx component state


    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', observeAll);
      cleanupHero && cleanupHero();
      cleanupGallery && cleanupGallery();
      cleanupTour && cleanupTour();
      obs.disconnect();
    };
  }, []);
}
