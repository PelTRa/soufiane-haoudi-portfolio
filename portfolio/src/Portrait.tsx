import { useEffect, useRef } from "react";

export function Portrait() {
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const photo = image.current;
    const area = photo?.closest<HTMLElement>(".contact-main");
    if (!photo || !area || !window.IntersectionObserver || !window.matchMedia) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame = 0, last = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    function follow(event: PointerEvent) {
      const box = area!.getBoundingClientRect();
      targetX = 2 * (event.clientX - box.left) / box.width - 1;
      targetY = 2 * (event.clientY - box.top) / box.height - 1;
    }
    function center() { targetX = targetY = 0; }
    function animate(now: number) {
      const t = now / 1000;
      // Equivalent to 8% easing per frame at 60Hz, independent of refresh rate.
      const weight = last ? 1 - Math.pow(.92, (now - last) * .06) : .08;
      last = now;
      x += (targetX - x) * weight;
      y += (targetY - y) * weight;
      const reach = Math.min(220, area!.clientWidth * .18);
      const dx = x * reach + 8 * Math.sin(.7 * t);
      const dy = y * reach / 2 + 8 * Math.cos(.9 * t);
      const tilt = 6 * x + 1.5 * Math.sin(.5 * t);
      photo!.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px) rotate(${tilt}deg)`;
      frame = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !reduced.matches) frame = requestAnimationFrame(animate);
      else {
        center();
        x = y = 0;
        photo!.style.removeProperty("transform");
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(area);
    area.addEventListener("pointermove", follow);
    area.addEventListener("pointerleave", center);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      area.removeEventListener("pointermove", follow);
      area.removeEventListener("pointerleave", center);
      reduced.removeEventListener("change", sync);
    };
  }, []);
  return <img ref={image} className="portrait" src={import.meta.env.BASE_URL + "assets/soofiane.webp"}
    alt="Soufiane" width="1440" height="1440" loading="lazy" decoding="async"/>;
}
