import { CVData } from '@/entities/cv/model';

export const victorData: CVData = {
  personalInfo: {
    fullName: 'Victor Manuel González Moreno',
    email: 'vmmoreno1999@gmail.com',
    phone: '+34 622 696 266',
    location: 'Barakaldo, Vizcaya',
    linkedin: 'linkedin.com/in/victor-manuelgonzalez-moreno',
    github: 'github.com/Bitxogm',
    website: 'https://bitxodev.com',
    photo: '',
  },

  summary:
    '• Desarrollador Full-Stack con background de 8+ años liderando proyectos industriales internacionales para OEMs premium — madurez, criterio técnico y trabajo bajo presión real.\n' +
    '• Proyectos propios en producción con IA aplicada, infraestructura Docker/VPS autogestionada y arquitecturas escalables.\n' +
    '• Formación intensiva Full-Stack en KeepCoding (2025–2026) · Stack: React, Next.js, Node.js, PostgreSQL, Docker.\n' +
    '• Inglés B2 · Incorporación inmediata.',

  experience: [
    {
      id: '1',
      company: 'Gestamp',
      position: 'Team Leader / Gestor de Proyectos Internacionales',
      location: 'Barakaldo',
      startDate: '2016',
      endDate: '2024',
      current: false,
      description:
        '• Gestión simultánea de +10 proyectos para OEMs premium (Mercedes-Benz, BMW, Audi, VW) con equipos de +15 personas en España, Alemania e India.\n' +
        '• Reducción de incidencias críticas en línea mediante protocolos de resolución en tiempo real — cero paradas no planificadas en los últimos 3 años.\n' +
        '• Interlocución directa con ingeniería de clientes premium: negociación técnica, gestión de expectativas y reporting ejecutivo.\n' +
        '• Diseño e implantación de procesos de mejora continua (Lean/Kaizen) con KPIs de calidad y entrega.',
    },
  ],

  education: [
    {
      id: '1',
      institution: 'KeepCoding Web Bootcamp',
      degree: 'Desarrollo Web Full-Stack',
      field: 'Cantabria',
      startDate: '2025',
      endDate: '2026',
      current: false,
    },
    {
      id: '2',
      institution: 'Instituto Nicolás Larburu',
      degree: 'Grado Superior — Fabricación y Ajuste de Matricería',
      field: 'Barakaldo',
      startDate: '',
      endDate: '',
      current: false,
    },
  ],

  skills: [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'TailwindCSS', 'HTML5', 'CSS3',
    'Node.js', 'Express', 'Python', 'REST API', 'API REST', 'JWT', 'OAuth',
    'PostgreSQL', 'MongoDB', 'Prisma', 'Firebase', 'Supabase',
    'Docker', 'Nginx', 'Linux', 'Git', 'GitHub', 'CI/CD',
    'Vitest', 'Jest',
    'Gemini', 'Claude', 'ElevenLabs', 'Whisper', 'RAG', 'Prompt Engineering',
    'Agile', 'Scrum', 'Microservicios',
  ],

  softSkills: [
    'Gestión de proyectos complejos',
    'Resolución de problemas críticos',
    'Comunicación client-facing',
    'Trabajo en equipo',
    'Autonomía y autoaprendizaje',
    'Agile / Scrum',
  ],

  projects: [
    {
      id: '1',
      name: 'TalentHub — Marketplace de CVs con IA  [ en producción ]',
      description:
        'Plataforma SaaS full-stack para publicación, búsqueda y análisis inteligente de CVs.\n' +
        '• Next.js App Router + JWT · PostgreSQL · Prisma · arquitectura hexagonal.\n' +
        '• Integración Gemini API: análisis automático, puntuación y sugerencias de mejora.\n' +
        '• Desplegado en VPS con Docker Compose y Nginx.',
      technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Gemini API', 'Docker', 'TailwindCSS'],
      link: 'https://talent.bitxodev.com',
    },
    {
      id: '2',
      name: 'Call-Spam-IA-Blocker — Agente IA anti-spam',
      description:
        'App Android con agente IA conversacional que intercepta y responde llamadas spam de forma autónoma.\n' +
        '• Asterisk AGI + ElevenLabs TTS + Whisper STT + Gemini 2.5 Flash en VPS propio.\n' +
        '• 3 modos: silencio, audio y conversación IA en tiempo real.\n' +
        '• 6 apps en producción: Docker + Nginx + Cloudflare en VPS Hetzner.',
      technologies: ['React Native', 'Expo', 'Python', 'Asterisk', 'ElevenLabs', 'Whisper', 'Gemini API', 'Docker'],
      link: '',
    },
    {
      id: '3',
      name: 'AgentLogic AI — Tutor Inteligente de Programación',
      description:
        'Plataforma educativa con tutor IA y visualización algorítmica.\n' +
        '• Firebase Auth + MongoDB Atlas · Generación de código contextual con Gemini AI.',
      technologies: ['Firebase', 'MongoDB Atlas', 'Gemini AI', 'TypeScript', 'REST API'],
      link: 'https://agentlogic.bitxodev.com',
    },
    {
      id: '4',
      name: 'Asistente de Refactorización con IA',
      description:
        'Analiza código multilenguaje y sugiere refactorizaciones con Prompt Engineering.\n' +
        '• Arquitectura REST desacoplada · Gemini API con análisis contextual.',
      technologies: ['Node.js', 'React', 'TypeScript', 'Gemini API', 'REST API', 'JWT'],
      link: 'https://codeai.bitxodev.com',
    },
  ],

  languages: [],
};
