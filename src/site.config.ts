export const SITE = {
  name: 'Our2cents',
  tagline: 'Thoughts & perspectives by Paul Antony & Raizel Suresh on AI, security, medicine, people, and life.',
  description: 'A joint publication by Paul Antony and Raizel Suresh exploring AI, security engineering, pediatric medicine, people, and lessons noted in life.',
  url: 'https://our2cents.org',
  authors: {
    paul: {
      name: 'Paul Antony',
      role: 'Security Engineering Leader',
      bio: 'Across 15+ years in security, Paul has secured enterprise cloud environments for Amazon, Adobe, Securonix, and Mattel. He specializes in AI-driven threat modeling, cloud architecture, and aligning technical security with business velocity.',
      socials: {
        linkedin: 'https://www.linkedin.com/in/paul-antony-36310a105/',
        email: 'paulantony.ecom@gmail.com',
      },
    },
    raizel: {
      name: 'Raizel Suresh',
      role: 'Pediatrician & Author',
      bio: 'Pediatrician (M.B.B.S, M.D), author of The Nativity Stories and Ingleside, and creator of Konjam Tamil. Writing on pediatric medicine, literature, and reflections on life.',
      socials: {
        linkedin: '',
        email: 'raizelmichelina@gmail.com',
      },
    },
  },
} as const;

export type AuthorKey = keyof typeof SITE.authors;

export function href(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return path === '/' ? `${base}/` : `${base}/${path.replace(/^\//, '')}`;
}
