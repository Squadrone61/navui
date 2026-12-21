import type { FileEntry } from '../types'

export const fileSystem: Record<string, FileEntry> = {
  me: {
    id: 'me',
    name: 'me',
    type: 'folder',
    path: '/me',
    icon: 'folder',
    children: ['about-me', 'contact', 'links', 'resume', 'resume-frontend'],
    defaultSize: { width: 580, height: 420 },
    showOnDesktop: true,
    desktopOrder: 0,
  },
  'about-me': {
    id: 'about-me',
    name: 'about-me.md',
    type: 'markdown',
    path: '/me/about-me.md',
    parentId: 'me',
    icon: 'file-text',
    contentModule: () => import('../content/about-me.md?raw'),
    defaultSize: { width: 640, height: 500 },
  },
  projects: {
    id: 'projects',
    name: 'Projects',
    type: 'folder',
    path: '/Projects',
    icon: 'folder',
    children: ['unseen-servant', 're-news', 'halaqat', 'zu-craft', 'ozkonak-elektrik', 'yt-player'],
    defaultSize: { width: 560, height: 420 },
  },
  contact: {
    id: 'contact',
    name: 'contact.txt',
    type: 'text',
    path: '/me/contact.txt',
    parentId: 'me',
    icon: 'file-text',
    contentModule: () => import('../content/contact.txt?raw'),
    defaultSize: { width: 540, height: 390 },
  },
  resume: {
    id: 'resume',
    name: 'resume.pdf',
    type: 'pdf',
    path: '/me/resume.pdf',
    parentId: 'me',
    icon: 'pdf',
    url: '/resume.pdf',
    description: 'AI Product & Full-Stack Engineer CV (ATS PDF)',
    defaultSize: { width: 500, height: 380 },
  },
  'resume-frontend': {
    id: 'resume-frontend',
    name: 'resume-lead.pdf',
    type: 'pdf',
    path: '/me/resume-lead.pdf',
    parentId: 'me',
    icon: 'pdf',
    url: '/resume-frontend-lead.pdf',
    description: 'Frontend Discipline Lead & Staff Frontend CV (ATS PDF)',
    defaultSize: { width: 500, height: 380 },
  },
  links: {
    id: 'links',
    name: 'links.txt',
    type: 'text',
    path: '/me/links.txt',
    parentId: 'me',
    icon: 'globe',
    contentModule: () => import('../content/links.txt?raw'),
    defaultSize: { width: 560, height: 440 },
  },
  'unseen-servant': {
    id: 'unseen-servant',
    name: 'Unseen Servant',
    type: 'link',
    path: '/Projects/Unseen Servant',
    parentId: 'projects',
    icon: 'dnd',
    url: 'https://unseenservant.safaakyuz.com',
    description:
      'Multiplayer D&D 5e web app where an AI Dungeon Master runs live campaigns & combat via a custom MCP bridge and Cloudflare Worker WebSockets (49 releases, v0.51.0).',
    defaultSize: { width: 500, height: 380 },
    showOnDesktop: true,
    desktopOrder: 1,
  },
  're-news': {
    id: 're-news',
    name: 're-news',
    type: 'link',
    path: '/Projects/re-news',
    parentId: 'projects',
    icon: 'terminal',
    url: 'https://github.com/Squadrone61/re-news',
    description:
      'Self-hosted 3-container AI newsletter agent built with the Claude Agent SDK, Next.js 14, PostgreSQL 16, Prisma, and Docker Compose (Email + Telegram delivery).',
    defaultSize: { width: 500, height: 380 },
    showOnDesktop: true,
    desktopOrder: 2,
  },
  halaqat: {
    id: 'halaqat',
    name: 'Halaqat',
    type: 'link',
    path: '/Projects/Halaqat',
    parentId: 'projects',
    icon: 'halaqat',
    url: 'https://halaqat.com.tr',
    description:
      'Public TÜBİTAK academic research platform visualizing II. Century Hadith transmission networks — built with SvelteKit + Three.js on Cloudflare Workers.',
    defaultSize: { width: 500, height: 380 },
    showOnDesktop: true,
    desktopOrder: 3,
  },
  'zu-craft': {
    id: 'zu-craft',
    name: 'ZÜ Craft',
    type: 'link',
    path: '/Projects/ZÜ Craft',
    parentId: 'projects',
    icon: 'zu-craft',
    url: 'https://zucraft.shop',
    description:
      'Bilingual (TR/EN) mobile-first scroll-driven 3D WebGL luxury showcase built with Next.js 15, React Three Fiber, GSAP ScrollTrigger, and Lenis.',
    defaultSize: { width: 500, height: 380 },
    showOnDesktop: true,
    desktopOrder: 4,
  },
  'ozkonak-elektrik': {
    id: 'ozkonak-elektrik',
    name: 'Ozkonak Elektrik',
    type: 'link',
    path: '/Projects/Ozkonak Elektrik',
    parentId: 'projects',
    icon: 'ozkonak',
    url: 'https://ozkonakelektrik.com.tr',
    description:
      'High-performance corporate website for Ozkonak Elektrik built with Astro, GSAP, Sharp, and Tailwind CSS.',
    defaultSize: { width: 500, height: 380 },
    showOnDesktop: true,
    desktopOrder: 5,
  },
  'yt-player': {
    id: 'yt-player',
    name: 'yt-player',
    type: 'link',
    path: '/Projects/yt-player',
    parentId: 'projects',
    icon: 'globe',
    url: 'https://github.com/Squadrone61/yt-player',
    description:
      'Cross-platform Electron desktop player for YouTube Music with system tray, OS media keys, Windows taskbar controls, and auto-updates.',
    defaultSize: { width: 500, height: 380 },
    showOnDesktop: true,
    desktopOrder: 6,
  },
}

export function getFileEntry(id: string): FileEntry | undefined {
  return fileSystem[id]
}

export function getChildren(parentId: string): FileEntry[] {
  return Object.values(fileSystem).filter((f) => f.parentId === parentId)
}

export function getDesktopIcons(): FileEntry[] {
  return Object.values(fileSystem)
    .filter((f) => f.showOnDesktop)
    .sort((a, b) => (a.desktopOrder ?? 99) - (b.desktopOrder ?? 99))
}
