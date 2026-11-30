import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

/* ──────────────────────────────────────────────────────────────
   Scroll suave (Lenis) sincronizado con ScrollTrigger
   ────────────────────────────────────────────────────────────── */
let lenis: Lenis | null = null;

if (!reduceMotion) {
	lenis = new Lenis({
		duration: 1.1,
		easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
		smoothWheel: true,
		touchMultiplier: 1.6,
	});

	document.documentElement.classList.add('has-lenis');
	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((time) => lenis?.raf(time * 1000));
	gsap.ticker.lagSmoothing(0);
}

/* ──────────────────────────────────────────────────────────────
   Navegación: scroll suave a los anclas + menú móvil
   ────────────────────────────────────────────────────────────── */
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuPanel = document.querySelector<HTMLElement>('[data-menu-panel]');
const menuIcon = document.querySelector<SVGPathElement>('[data-menu-icon]');

function closeMenu() {
	if (!menuPanel || !menuToggle) return;

	menuPanel.classList.add('pointer-events-none', 'opacity-0', '-translate-y-3');
	menuPanel.classList.remove('pointer-events-auto', 'opacity-100', 'translate-y-0');
	menuToggle.setAttribute('aria-expanded', 'false');
	menuToggle.setAttribute('aria-label', menuToggle.dataset.labelClose ?? 'Cerrar menú');
	document.body.style.overflow = '';

	if (menuIcon) menuIcon.setAttribute('d', 'M3 6h18M3 12h18M3 18h18');
}

if (menuToggle && menuPanel) {
	menuToggle.dataset.labelClose = menuToggle.getAttribute('aria-label') ?? 'Cerrar menú';

	menuToggle.addEventListener('click', () => {
		const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

		if (isOpen) {
			closeMenu();
			return;
		}

		menuToggle.setAttribute('aria-expanded', 'true');
		menuPanel.classList.remove('pointer-events-none', 'opacity-0', '-translate-y-3');
		menuPanel.classList.add('pointer-events-auto', 'opacity-100', 'translate-y-0');
		document.body.style.overflow = 'hidden';

		if (menuIcon) menuIcon.setAttribute('d', 'M6 6l12 12M18 6L6 18');
	});
}

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
	link.addEventListener('click', (event) => {
		const id = link.getAttribute('href');
		if (!id || id === '#') return;

		const target = document.querySelector<HTMLElement>(id);
		if (!target) return;

		event.preventDefault();
		closeMenu();

		if (lenis) {
			lenis.scrollTo(target, { offset: -72, duration: 1.3 });
		} else {
			target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
		}
	});
});

const nav = document.querySelector<HTMLElement>('[data-nav]');

function syncNav() {
	nav?.classList.toggle('is-scrolled', window.scrollY > 20);
}

window.addEventListener('scroll', syncNav, { passive: true });
syncNav();

/* ──────────────────────────────────────────────────────────────
   Cursor personalizado (punto + anillo con inercia)
   ────────────────────────────────────────────────────────────── */
function initCursor() {
	if (!hasFinePointer) return;

	const dot = document.querySelector<HTMLElement>('.cursor-dot');
	const ring = document.querySelector<HTMLElement>('.cursor-ring');
	const label = ring?.querySelector<HTMLElement>('.cursor-ring__label');
	if (!dot || !ring) return;

	gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

	const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
	const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
	const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
	const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });

	window.addEventListener(
		'mousemove',
		(event) => {
			dotX(event.clientX);
			dotY(event.clientY);
			ringX(event.clientX);
			ringY(event.clientY);
			gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
		},
		{ passive: true }
	);

	document.addEventListener('mouseleave', () => {
		gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
	});

	document.addEventListener('mouseover', (event) => {
		const target = (event.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]');
		if (!target) return;

		const text = target.dataset.cursor;

		if (label && text) {
			label.textContent = text;
			gsap.to(label, { opacity: 1, duration: 0.2 });
			gsap.to(ring, {
				width: 66,
				height: 66,
				borderColor: 'rgba(52, 211, 153, 0.9)',
				duration: 0.35,
				ease: 'power3',
			});
		} else {
			gsap.to(ring, {
				width: 54,
				height: 54,
				borderColor: 'rgba(52, 211, 153, 0.9)',
				duration: 0.35,
				ease: 'power3',
			});
		}

		gsap.to(dot, { scale: 0.35, duration: 0.3 });
	});

	document.addEventListener('mouseout', (event) => {
		const from = (event.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]');
		const to = (event.relatedTarget as HTMLElement | null)?.closest?.('a, button, [data-cursor]');
		if (!from || from === to) return;

		if (label) gsap.to(label, { opacity: 0, duration: 0.2 });
		gsap.to(ring, {
			width: 38,
			height: 38,
			borderColor: 'rgba(52, 211, 153, 0.45)',
			duration: 0.35,
			ease: 'power3',
		});
		gsap.to(dot, { scale: 1, duration: 0.3 });
	});
}

/* ──────────────────────────────────────────────────────────────
   Botones magnéticos
   ────────────────────────────────────────────────────────────── */
function initMagnetic() {
	document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((element) => {
		const moveX = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3' });
		const moveY = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3' });

		element.addEventListener('mousemove', (event) => {
			const rect = element.getBoundingClientRect();
			moveX((event.clientX - rect.left - rect.width / 2) * 0.25);
			moveY((event.clientY - rect.top - rect.height / 2) * 0.32);
		});

		element.addEventListener('mouseleave', () => {
			moveX(0);
			moveY(0);
		});
	});
}

/* ──────────────────────────────────────────────────────────────
   Halo que sigue al cursor en las tarjetas
   ────────────────────────────────────────────────────────────── */
function initSpotlight() {
	document.querySelectorAll<HTMLElement>('.spotlight').forEach((card) => {
		card.addEventListener('mousemove', (event) => {
			const rect = card.getBoundingClientRect();
			card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
			card.style.setProperty('--my', `${event.clientY - rect.top}px`);
		});
	});
}

/* ──────────────────────────────────────────────────────────────
   Máquina de escribir
   ────────────────────────────────────────────────────────────── */
function initTypewriter() {
	const element = document.querySelector<HTMLElement>('[data-typewriter]');
	if (!element) return;

	let words: string[] = [];
	try {
		words = JSON.parse(element.dataset.words ?? '[]') as string[];
	} catch {
		words = [];
	}

	if (!words.length) return;

	// Con menos movimiento dejamos la primera palabra fija.
	if (reduceMotion) {
		element.textContent = words[0];
		return;
	}

	let index = 0;

	const type = (word: string) => {
		const state = { length: 0 };

		gsap.to(state, {
			length: word.length,
			duration: word.length * 0.055,
			ease: 'none',
			onUpdate: () => {
				element.textContent = word.slice(0, Math.floor(state.length));
			},
			onComplete: () => {
				gsap.delayedCall(1.9, () => {
					gsap.to(state, {
						length: 0,
						duration: word.length * 0.028,
						ease: 'none',
						onUpdate: () => {
							element.textContent = word.slice(0, Math.floor(state.length));
						},
						onComplete: () => {
							index = (index + 1) % words.length;
							type(words[index]);
						},
					});
				});
			},
		});
	};

	gsap.delayedCall(1.6, () => type(words[0]));
}

/* ──────────────────────────────────────────────────────────────
   Contadores
   ────────────────────────────────────────────────────────────── */
function initCounters() {
	document.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
		const target = parseFloat(element.dataset.count ?? '0');
		const suffix = element.dataset.suffix ?? '';

		if (reduceMotion) {
			element.textContent = `${target}${suffix}`;
			return;
		}

		const state = { value: 0 };

		ScrollTrigger.create({
			trigger: element,
			start: 'top 88%',
			once: true,
			onEnter: () => {
				gsap.to(state, {
					value: target,
					duration: 1.8,
					ease: 'power2.out',
					onUpdate: () => {
						element.textContent = `${Math.round(state.value)}${suffix}`;
					},
				});
			},
		});
	});
}

/* ──────────────────────────────────────────────────────────────
   Animaciones al hacer scroll
   ────────────────────────────────────────────────────────────── */
function initScrollAnimations() {
	// Parallax del hero (solo existe en la home)
	if (document.querySelector('#inicio')) {
		gsap.to('#inicio .hero-glow', {
			yPercent: 24,
			ease: 'none',
			scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
		});

		gsap.to('.hero-content', {
			yPercent: -14,
			autoAlpha: 0.2,
			ease: 'none',
			scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
		});

		gsap.to('.hero-panel', {
			yPercent: 9,
			ease: 'none',
			scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
		});
	}

	// Aparición de los bloques
	gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
		gsap.from(element, {
			y: 36,
			autoAlpha: 0,
			duration: 0.9,
			ease: 'power3.out',
			scrollTrigger: { trigger: element, start: 'top 88%', once: true },
		});
	});

	// Línea del proceso
	const line = document.querySelector<HTMLElement>('[data-process-line]');
	if (line) {
		gsap.to(line, {
			scaleX: 1,
			ease: 'none',
			scrollTrigger: {
				trigger: line.closest('ol') ?? line,
				start: 'top 78%',
				end: 'top 38%',
				scrub: 0.6,
			},
		});
	}

	// Etiquetas flotantes del hero
	document.querySelectorAll<HTMLElement>('[data-float]').forEach((element) => {
		const delay = parseFloat(element.dataset.floatDelay ?? '0');

		gsap.to(element, {
			y: -13,
			duration: 2.4,
		 ease: 'sine.inOut',
			repeat: -1,
			yoyo: true,
			delay,
		});
	});

	// Ráfaga de glitch al entrar en pantalla
	document.querySelectorAll<HTMLElement>('.glitch').forEach((element) => {
		ScrollTrigger.create({
			trigger: element,
			start: 'top 88%',
			once: true,
			onEnter: () => burstGlitch(element),
		});
	});
}

function burstGlitch(element: HTMLElement) {
	element.classList.add('is-glitching');
	gsap.delayedCall(0.7, () => element.classList.remove('is-glitching'));
}

/* ──────────────────────────────────────────────────────────────
   Intro del hero
   ────────────────────────────────────────────────────────────── */
function initHeroIntro() {
	// La intro solo aplica al hero de la home.
	if (!document.querySelector('[data-hero="badge"]')) return;

	const timeline = gsap.timeline({
		delay: 0.15,
		defaults: { ease: 'power3.out' },
	});

	timeline
		.from('[data-hero="badge"]', { y: -16, autoAlpha: 0, duration: 0.6 })
		.from('[data-char]', { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.028 }, '-=0.35')
		.from('[data-typewriter]', { y: 26, autoAlpha: 0, duration: 0.7 }, '-=0.55')
		.from('#inicio .glitch', { y: 26, autoAlpha: 0, duration: 0.7 }, '-=0.6')
		.from('[data-hero="description"]', { y: 20, autoAlpha: 0, duration: 0.7 }, '-=0.5')
		.from('[data-hero="highlights"] li', { x: -16, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, '-=0.45')
		.from('[data-hero="ctas"]', { y: 20, autoAlpha: 0, duration: 0.6 }, '-=0.4')
		.from('[data-panel]', { y: 46, autoAlpha: 0, duration: 0.9, ease: 'power4.out' }, '-=0.9')
		.from('[data-float]', { scale: 0.7, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, '-=0.6');
}

/* ──────────────────────────────────────────────────────────────
   Arranque
   ────────────────────────────────────────────────────────────── */
initCursor();
initMagnetic();
initSpotlight();
initTypewriter();
initCounters();

if (!reduceMotion) {
	initHeroIntro();
	initScrollAnimations();

	// Un glitch extra al pasar el ratón por los títulos.
	document.querySelectorAll<HTMLElement>('.glitch').forEach((element) => {
		element.addEventListener('mouseenter', () => burstGlitch(element));
	});
} else {
	// Sin animaciones: los contadores y el glitch se queda estáticos.
	document.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
		const target = parseFloat(element.dataset.count ?? '0');
		element.textContent = `${target}${element.dataset.suffix ?? ''}`;
	});
}

// Las fuentes cambian el layout: recalculamos las posiciones de scroll.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
