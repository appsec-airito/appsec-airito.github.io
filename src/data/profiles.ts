export interface Profile {
  id: string;
  name: string;
  role: string;
  tagline: string;
  bio: string;
  avatarInitials: string;
  stats?: { num: string; label: string }[];
  focus: { h: string; p: string }[];
  experience?: { date: string; role: string; at: string; detail: string }[];
  tech?: string[];
  beyond?: { h: string; p: string; href?: string; cta?: string; links?: { label: string; href: string }[] }[];
  credentials?: string[];
  education?: { degree: string; school: string; year?: string; detail?: string }[];
  presentations?: { title: string; forum: string; date: string }[];
  advocacy?: { title: string; detail: string }[];
  socials: {
    linkedin?: string;
    email?: string;
    resumeStatus?: string;
  };
}

export const PROFILES: Record<'raizel' | 'paul', Profile> = {
  raizel: {
    id: 'raizel',
    name: 'Raizel Michelina Suresh',
    role: 'Pediatrician, Author & Creator',
    tagline: 'Pediatrician, author of poetry books and short stories, creator of Konjam Tamil, and former essayist behind The Synonyms of Opinion.',
    bio: 'Dr. Raizel Michelina Suresh, M.B.B.S, M.D, is a pediatrician and author of poetry books and short stories. She is the author of two self-published books titled The Nativity Stories and Ingleside, and contributed poetry featured in an anthology of love poems. Formerly running the blog The Synonyms of Opinion covering popular culture, books, and science, she is also the founder of Konjam Tamil—an Etsy shop offering learning products designed to teach spoken Tamil to young NRI children.',
    avatarInitials: 'RS',
    stats: [
      { num: 'Pediatrician', label: 'M.B.B.S · M.D' },
      { num: 'Author', label: 'The Nativity Stories & Ingleside' },
      { num: 'Creator', label: 'Konjam Tamil & Former Blog' },
    ],
    focus: [
      { h: 'Poetry Books & Short Stories', p: 'Author of two self-published volumes, The Nativity Stories and Ingleside, as well as poetry published in an anthology of love poems.' },
      { h: 'The Synonyms of Opinion', p: 'Former running blog exploring essays and thought pieces across popular culture, literature and books, and science topics.' },
      { h: 'Konjam Tamil (Etsy Shop)', p: 'Curated products and learning materials tailored to help young NRI children connect with and learn spoken Tamil naturally.' },
      { h: 'Pediatrics & Human Observations', p: 'Blending clinical perspective in pediatric medicine with narrative storytelling, empathy, and observations on everyday life.' },
    ],
    tech: [
      'Poetry Books & Stories',
      'The Nativity Stories',
      'Ingleside',
      'Love Poems Anthology',
      'The Synonyms of Opinion',
      'Konjam Tamil (Etsy)',
      'Pediatric Medicine',
    ],
    education: [
      {
        degree: 'Bachelor of Medicine, Bachelor of Surgery (M.B.B.S)',
        school: 'Stanley Medical College and Hospital, Tamil Nadu Dr. MGR Medical University',
        year: '2022',
        detail: 'Premier medical institution in Chennai, India.',
      },
      {
        degree: 'Pediatrics Residency (M.D)',
        school: 'Baystate Children’s Hospital, Springfield, MA',
        year: '2024 — Present',
        detail: 'Specialty training in pediatric medicine.',
      },
    ],
    advocacy: [
      {
        title: 'Legislative Advocacy on Cyberbullying',
        detail: 'Researched clinical and developmental impacts of cyberbullying and advocated directly to State Representatives on legislative solutions (Feb 2026).',
      },
      {
        title: 'Maternal & Community Literacy (East Longmeadow Library)',
        detail: 'Designed developmental education and reading guides for new mothers supporting infant bonding and cognitive growth.',
      },
    ],
    beyond: [
      {
        h: 'Books & Anthologies',
        p: 'Author of two self-published books titled The Nativity Stories and Other Poems and Ingleside, along with a separate poem published in an anthology of love poems.',
        links: [
          {
            label: 'The Nativity Stories on Amazon →',
            href: 'https://www.amazon.in/Nativity-Stories-Other-Poems/dp/B09CYWSXV4',
          },
          {
            label: 'Ingleside on Amazon →',
            href: 'https://www.amazon.in/Ingleside-Raizel-Michelina-Suresh/dp/9394573496',
          },
        ],
      },
      {
        h: 'The Synonyms of Opinion',
        p: 'Her previous running blog where she published essays and critical thoughts analyzing popular culture, book reviews, and scientific ideas.',
      },
      {
        h: 'Konjam Tamil · Tamil Folktales Book 1 (Etsy Shop)',
        p: 'Founded Konjam Tamil on Etsy, crafting playful Tamil children’s books and learning products—including Tamil Folktales Book 1—tailored to help young diaspora and NRI children learn Tamil effortlessly.',
        href: 'https://www.etsy.com/listing/4624773669/tamil-folktales-book-1-o-tamil-childrens',
        cta: 'Shop Tamil Folktales Book 1 on Etsy →',
      },
    ],
    credentials: [
      'M.B.B.S & M.D',
      'Author · The Nativity Stories',
      'Author · Ingleside',
      'Contributor · Anthology of Love Poems',
      'Founder · Konjam Tamil',
      'Licensed Physician · Massachusetts & Washington State',
    ],
    socials: {
      email: 'raizelmichelina@gmail.com',
      resumeStatus: 'Curriculum Vitae on file',
    },
  },
  paul: {
    id: 'paul',
    name: 'Paul Antony',
    role: 'Security Engineering Leader',
    tagline: 'Securing cloud at enterprise scale, where deep technical security meets the P&L.',
    bio: "Across more than 15 years in security — over a decade of it full-time — I've secured cloud environments at enterprise scale for Amazon, Adobe, Securonix, and Mattel. I work where engineering rigor meets security strategy, building the automation, threat models, and secure-by-design practices that let large organizations ship quickly without compromising safety.",
    avatarInitials: 'PA',
    stats: [
      { num: '15+', label: 'years in security' },
      { num: '1,200+', label: 'apps threat-modeled' },
      { num: '700+', label: 'practitioners enabled' },
    ],
    focus: [
      { h: 'Cloud security at scale', p: 'Securing enterprise cloud migrations and automating continuous certification across large application portfolios.' },
      { h: 'AI-driven threat modeling', p: 'Scaling threat modeling and Secure Product Life Cycle practices, and training 700+ practitioners to threat-model and build secure software.' },
      { h: 'Leadership & strategy', p: 'Building high-performing teams and turning security from a cost center into a competitive advantage.' },
    ],
    experience: [
      {
        date: '2023 — Present', role: 'Security Engineer Lead', at: 'Amazon',
        detail: 'Leading secure cloud migration and automated, continuous security certification across the application portfolio. Built automation that cut Privacy review effort 50% and Incident Response review effort 30%. In separate work, threat-modeled 95+ applications through the legacy data-center-to-AWS migration.',
      },
      {
        date: '2019 — 2023', role: 'Senior Security Researcher', at: 'Adobe',
        detail: 'Scaled threat modeling, Secure Product Life Cycle, and pre-audit automation across 100+ products, and ran an enablement program that trained 700+ principals, software engineers, and managers to threat-model and build secure applications — supporting a system that handled 1,000+ threat models.',
      },
      {
        date: '2017 — 2019', role: 'Senior Security Engineer', at: 'Securonix',
        detail: 'Built a PySpark detection-engineering framework that drove multi-million-dollar revenue — years before AI and LLMs reached security. Also delivered 120+ presales assessments and engineered 200+ custom detection rules.',
      },
      {
        date: '2016 — 2017', role: 'Global IT Security Engineer', at: 'Mattel',
        detail: 'Ran vulnerability management across 1,600+ AWS instances against OWASP, SANS, and NIST 800-53.',
      },
      {
        date: '2011 — 2015', role: 'System & Network Admin Manager', at: 'Sophie & Associates',
        detail: 'Led a 20-person IT team securing 40+ servers and network systems.',
      },
    ],
    tech: ['AWS', 'Azure', 'Python', 'Bash', 'Docker', 'Kubernetes', 'NIST', 'OWASP', 'ISO 27001', 'PCI', 'HIPAA'],
    beyond: [
      { h: 'Home lab & self-hosted AI', p: 'Runs a private, self-hosted LLM on a home network — staying hands-on with the technology I secure by day and building the things I want to understand from the inside out.' },
      { h: 'Founder & operator', p: 'Built a short-term-rental portfolio from the ground up and runs it through a team of managers — leadership on the business side, not just the security side.' },
      { h: 'Giving back', p: 'Volunteers with and contributes to nonprofit organizations.' },
    ],
    credentials: [
      'CISSP',
      'CEH',
      'MS · Cyber Security Engineering, USC',
      'BEng · VIT University',
      'Ignite · Stanford Graduate School of Business',
    ],
    socials: {
      linkedin: 'https://www.linkedin.com/in/paul-antony-36310a105/',
      email: 'paulantony.ecom@gmail.com',
    },
  },
};
