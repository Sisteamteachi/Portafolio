/**
 * Tipos del contenido editable de `src/data/site.json`.
 *
 * Si añades un campo nuevo al JSON, añádelo también aquí para que el editor
 * te avise si te falta un dato obligatorio.
 */

export interface LinkItem {
	label: string;
	href: string;
}

export interface Cta {
	label: string;
	href: string;
}

export interface TagItem {
	label: string;
	icon: string;
}

export interface ServiceItem {
	icon: string;
	title: string;
	description: string;
	tags: string[];
}

export interface StatItem {
	value: number;
	suffix: string;
	label: string;
}

export interface ProcessStep {
	number: string;
	title: string;
	description: string;
}

export interface ProjectItem {
	title: string;
	category: string;
	year: string;
	url: string;
	domain: string;
	image: string;
	summary: string;
	description: string;
	tags: string[];
	deliverables: string[];
}

export interface ToolItem {
	name: string;
	tag: string;
	image: string;
	description: string;
	url: string;
	codeUrl: string;
	cta: string;
	badges: string[];
	/** Si es false, la tarjeta muestra "disponible muy pronto" en vez de un enlace. */
	available: boolean;
}

export interface TeamMember {
	name: string;
	initials: string;
	role: string;
	location: string;
	bio: string;
	stack: string[];
	web: string;
	github: string;
	linkedin: string;
	email: string;
	available: boolean;
}

export interface CodePanel {
	fileName: string;
	lines: string[];
}

export interface SiteData {
	brand: {
		name: string;
		logoMark: string;
		tagline: string;
	};
	seo: {
		title: string;
		description: string;
		image: string;
		locale: string;
		keywords: string[];
	};
	nav: {
		links: LinkItem[];
		cta: Cta;
		menuOpenLabel: string;
		menuCloseLabel: string;
	};
	hero: {
		badge: string;
		titleTop: string;
		typedWords: string[];
		titleBottom: string;
		description: string;
		highlights: string[];
		primaryCta: Cta;
		secondaryCta: Cta;
		codePanel: CodePanel;
		floatingTags: TagItem[];
	};
	marquee: {
		items: string[];
	};
	services: {
		eyebrow: string;
		title: string;
		description: string;
		items: ServiceItem[];
	};
	projects: {
		eyebrow: string;
		title: string;
		description: string;
		items: ProjectItem[];
	};
	tools: {
		eyebrow: string;
		title: string;
		description: string;
		items: ToolItem[];
	};
	team: {
		eyebrow: string;
		title: string;
		description: string;
		members: TeamMember[];
	};
	stats: {
		items: StatItem[];
	};
	process: {
		eyebrow: string;
		title: string;
		description: string;
		steps: ProcessStep[];
	};
	contact: {
		eyebrow: string;
		title: string;
		description: string;
		email: string;
		whatsapp: string;
		whatsappUrl: string;
		location: string;
		socials: LinkItem[];
	};
	footer: {
		text: string;
		links: LinkItem[];
		copyright: string;
		builtWith: string;
	};
}
