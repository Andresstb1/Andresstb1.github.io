// All editable content lives here. Change a line, push, and the site rebuilds.

export const person = {
  name: 'Andrés Sánchez-Toril',
  fullName: 'Andrés Sánchez-Toril Bastrygina',
  role: 'Physics engineer working on post-quantum cryptography and quantum communication',
  location: 'Copenhagen, Denmark',
  email: 'andres@qcsolutions.io',
  linkedin: 'https://tinyurl.com/Andresstb',
  github: 'https://github.com/Andresstb1',
  cv: '/docs/Andres_Sanchez-Toril_CV.pdf',
  thesisPdf: '/docs/Andres_Sanchez-Toril_BSc_Thesis_Post-Quantum_Cryptography.pdf',
};

export type Experience = {
  org: string;
  role: string;
  dates: string;
  place: string;
  points: string[];
  logo?: string;
};

// Most recent first.
export const experience: Experience[] = [
  {
    org: 'HYBPIC',
    role: 'Cleanroom process and characterization intern',
    dates: 'May 2026 – Aug 2026',
    place: 'Valencia, Spain',
    points: [
      'Developed and stabilised PVD magnetron-sputtering recipes for Cu, Ti and Al films used in PIC metallization, and wrote the platform’s standard recipes for multi-metal integration.',
      'Quantified wafer-scale uniformity and run-to-run repeatability, linking chamber conditions (power, pressure, gas flow) to film properties.',
    ],
  },
  {
    org: 'CERN IdeaSquare and ESADE FusionPoint',
    role: 'Challenge Based Innovation project',
    dates: 'Sep 2024',
    place: 'Geneva, Switzerland',
    points: [
      'Prototyped sensors and automated sorting mechanisms in rapid development cycles, and presented technical briefs to international industry evaluators.',
    ],
  },
  {
    org: 'UPVfab',
    role: 'Process test research engineer intern',
    dates: 'Jul 2024 – Jul 2025',
    place: 'Valencia, Spain',
    points: [
      'Characterised sputtered Ti, Al and Cu films with ellipsometry, profilometry and four-point-probe measurements.',
      'Built statistical models of film thickness against deposition power and time; the resulting reference charts are now the lab’s standard.',
    ],
  },
  {
    org: 'Quantum Computing Solutions',
    role: 'Co-founder (part-time)',
    dates: 'Apr 2024 – present',
    place: 'Valencia and Copenhagen',
    logo: '/img/qcs-logo.webp',
    points: [
      'Start-up offering post-quantum migration services: cryptographic inventory, quantum risk assessment and migration roadmaps towards NIST FIPS 203, 204 and 205, including public-sector projects in Spain delivered with IBM.',
      'I lead Nordic business development alongside my MSc: channel partners in NIS2 and GRC consulting, and qualification of regulated-sector prospects.',
    ],
  },
  {
    org: 'Innova Physics',
    role: 'Co-coordinator and R&D researcher',
    dates: 'Sep 2023 – Sep 2024',
    place: 'Valencia, Spain',
    points: [
      'Designed electromagnetic fields for electron-beam confinement in an accelerator concept for cancer treatment, modelled in COMSOL to minimise beam losses.',
    ],
  },
];

export type Work = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  tools: string;
  href: string;
  img?: string;
  external?: boolean;
};

export const work: Work[] = [
  {
    slug: 'pic-design',
    title: 'Photonic integrated circuit design',
    context: 'UPV postgraduate programme, 2026',
    summary:
      'From mode solving to tape-out-ready layouts: couplers, MZIs and a four-channel CWDM demultiplexer on SiN and SOI.',
    tools: 'Tidy3D, GDSFactory, SAX, KLayout',
    href: '/work/pic-design/',
    img: '/img/cwdm-demux-sm.webp',
  },
  {
    slug: 'programmable-photonics',
    title: 'Programmable photonics',
    context: 'UPV postgraduate programme, 2026',
    summary:
      'Hexagonal MZI meshes with thermo-optic tuning, microwave-photonic filtering, and graph-based optical routing.',
    tools: 'GDSFactory, NumPy, NetworkX',
    href: '/work/programmable-photonics/',
    img: '/img/hex-mesh-cell-sm.webp',
  },
  {
    slug: 'gramo',
    title: 'Graphene mode filter for silicon nitride waveguides',
    context: 'Research report, June 2024',
    summary:
      'Design and optimisation of graphene-on-SiN filters that suppress either the TE0 or the TE1 mode.',
    tools: 'Electromagnetic simulation',
    href: '/papers/graphene-mode-filter-sin-waveguide.pdf',
    external: true,
  },
  {
    slug: 'ising-2d',
    title: 'Two-dimensional Ising model',
    context: 'Group study, BSc Engineering Physics',
    summary:
      'Exact results for energy, specific heat and magnetisation (Onsager, Yang) and the critical scaling of the susceptibility, checked against Metropolis Monte Carlo simulations of a spin lattice.',
    tools: 'Python, Monte Carlo',
    href: '/papers/ising-model-2d.pdf',
    external: true,
  },
  {
    slug: 'ising-1d',
    title: 'One-dimensional Ising model',
    context: 'Individual study, BSc Engineering Physics',
    summary:
      'Analytical thermodynamics of a spin chain, validated by simulation with and without an external field.',
    tools: 'Python',
    href: '/papers/ising-model-1d.pdf',
    external: true,
  },
  {
    slug: 'hot-carriers',
    title: 'Hot-carrier generation in plasmonic nanoparticles',
    context: 'Article analysis, Nanotechnology',
    summary: 'A critical reading of why atomic structure matters for hot-carrier generation.',
    tools: 'Literature analysis',
    href: '/papers/hot-carriers-plasmonic-nanoparticles.pdf',
    external: true,
  },
];
