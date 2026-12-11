export type PortfolioLink = {
    label: string;
    href: string;
};

type ProjectDetails = {
    name: string;
    description: string;
    stack: readonly string[];
    font?: string;
    size?: string;
    spacing?: string;
    weight?: string | number;
};

export type Project = ProjectDetails & {
    href?: string;
    repository?: string;
};

export type TimelineEntry = {
    year: string;
    description: string;
};

export type TechnologyGroup = {
    category: string;
    items: readonly string[];
};

export type BioHighlight = {
    text: string;
    icon: 'layers' | 'wrench' | 'sparkle';
};

export type Portfolio = {
    version: string;
    profile: {
        name: string;
        handle: string;
        descriptor: string;
        headline: string;
        bio: string;
        /** Words in `bio` shown as small chips in the hero, each with an icon. */
        bioHighlights?: readonly BioHighlight[];
        email: string;
    };
    featuredProject: Project;
    projects: readonly Project[];
    background: readonly TimelineEntry[];
    technologies: readonly TechnologyGroup[];
    links: readonly PortfolioLink[];
    footer: {
        buildLabel: string;
        locationPrefix: string;
        location: string;
    };
    contact: {
        heading: readonly [string, string];
    };
    seo: {
        siteUrl: string;
        author: string;
        language: string;
        locale: string;
        socialHandle: string;
    };
};

export const portfolio: Portfolio = {
    version: '7.1',
    profile: {
        name: 'swoth.dev',
        handle: '@swothh',
        descriptor: 'developer',
        headline: "Hello, I'm Mustafa.",
        bio: 'I build thoughtful digital products, tools, and experiments for the web.',
        bioHighlights: [
            { text: 'digital products', icon: 'layers' },
            { text: 'tools', icon: 'wrench' },
            { text: 'experiments', icon: 'sparkle' },
        ],
        email: 'me@swoth.dev',
    },
    featuredProject: {
        name: 'riddleo',
        description: "a daily riddle that's smarter than you think 🧩",
        stack: ['TypeScript', 'Next.js', 'Tailwind', 'shadcn/ui'],
        href: 'https://www.riddleo.com',
        font: "'Gochi Hand', cursive",
        spacing: '0em',
        weight: 400,
    },
    projects: [
        {
            name: 'figurine',
            description: 'little people, drawn from data 🧍',
            stack: ['TypeScript', 'React', 'SVG', 'Bun'],
            href: 'https://figurine.swoth.dev',
            repository: 'Swothh/figurine',
        },
        {
            name: 'curshift',
            description: 'cursors that shift shape 🖱️',
            stack: ['TypeScript', 'React', 'SVG', 'Web Audio'],
            href: 'https://curshift.swoth.dev',
        },
        {
            name: 'swoth.dev',
            description: 'a portfolio that speaks for me 🔧',
            stack: ['TypeScript', 'Astro', 'Tailwind'],
            href: 'https://github.com/Swothh/swoth.dev',
            repository: 'Swothh/swoth.dev',
        },
        {
            name: 'Taleon',
            description: 'write it raw, read beautifully 📖',
            stack: ['TypeScript', 'Bun', 'Next.js', 'Tailwind'],
            href: 'https://taleon.swoth.dev',
            font: "'Newsreader', serif",
            spacing: '0em',
        },
    ],
    background: [
        {
            year: '2024',
            description: 'Started university.',
        },
        {
            year: '2023',
            description: 'Graduated from high school.',
        },
        {
            year: '2017',
            description: 'Wrote my first lines of code.',
        },
        {
            year: '2010',
            description: 'Swam for the first time. Not sure why this is here.',
        },
    ],
    technologies: [
        {
            category: 'Languages',
            items: ['TypeScript', 'JavaScript', 'Rust', 'Go', 'Java'],
        },
        {
            category: 'Front-end',
            items: ['React', 'Next.js', 'Astro', 'Tailwind CSS', 'shadcn/ui'],
        },
        {
            category: 'Back-end',
            items: ['Node.js', 'Bun', 'Elysia', 'Hono', 'OpenAPI'],
        },
        {
            category: 'Databases',
            items: ['PostgreSQL', 'Redis', 'MongoDB', 'Supabase'],
        },
    ],
    links: [
        { label: 'GitHub', href: 'https://github.com/Swothh' },
        { label: 'X', href: 'https://x.com/Swoth_' },
    ],
    footer: {
        buildLabel: 'Built with',
        locationPrefix: 'in',
        location: 'Antalya',
    },
    contact: {
        heading: ['For projects, ideas,', 'or a simple hello.'],
    },
    seo: {
        siteUrl: 'https://swoth.dev',
        author: 'Mustafa',
        language: 'en',
        locale: 'en_US',
        socialHandle: '@Swoth_',
    },
};
