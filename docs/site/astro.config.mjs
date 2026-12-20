// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Better Call Saul',
			description:
				'How a multi-tenant RAG system over Indian legal documents is built, one justified brick at a time.',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/VedhaVishal/better-call-saul' },
			],
			sidebar: [
				{ label: 'Overview', link: '/' },
				{ label: 'Roadmap', slug: 'roadmap' },
				{ label: 'Kanban', slug: 'kanban' },
				{ label: 'Progress log', slug: 'progress' },
				{ label: 'Decision records', items: [{ autogenerate: { directory: 'adr' } }] },
			],
		}),
	],
});
