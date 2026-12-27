export interface SearchItem {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  icon: string;
  tags: string[];
}

export const searchItems: SearchItem[] = [
  // Quest Logs
  {
    id: 'quest-logs',
    title: 'Quest Logs Overview',
    category: 'Quest Logs',
    description: 'Step-by-step game development learning paths from ideation to launching on stores.',
    url: 'quest-logs/',
    icon: '🗺️',
    tags: ['guides', 'learning', 'tutorials', 'quest', 'path', 'fundamentals']
  },
  {
    id: 'getting-started',
    title: 'Getting Started Guide',
    category: 'Quest Logs',
    description: 'Your 10-minute quickstart to game development setup, mindsets, and core tools.',
    url: 'quest-logs/getting-started/',
    icon: '🚀',
    tags: ['setup', 'beginner', 'first steps', 'mindset', 'indie game academy']
  },
  {
    id: 'game-design-101',
    title: 'Game Design 101',
    category: 'Quest Logs',
    description: 'Core game mechanics, game loops, player motivation, level flow, and design frameworks.',
    url: 'quest-logs/game-design-101/',
    icon: '🎮',
    tags: ['design', 'mechanics', 'game loop', 'gameplay', 'prototyping']
  },
  {
    id: 'your-first-game',
    title: 'Your First Game',
    category: 'Quest Logs',
    description: 'Scope down, build a minimal playable prototype, and finish your very first game project.',
    url: 'quest-logs/your-first-game/',
    icon: '🕹️',
    tags: ['prototype', 'scoping', 'game jam', 'first project', 'completion']
  },
  {
    id: 'publishing-guide',
    title: 'Publishing Guide',
    category: 'Quest Logs',
    description: 'Steam, itch.io, iOS, Android, trailer polish, marketing setup, and store launch strategies.',
    url: 'quest-logs/publishing-guide/',
    icon: '📦',
    tags: ['steam', 'itch.io', 'marketing', 'store page', 'release', 'launch']
  },

  // Equipment
  {
    id: 'equipment',
    title: 'Equipment Hub',
    category: 'Equipment',
    description: 'Tool recommendations for game engines, art, audio, and management.',
    url: 'equipment/',
    icon: '⚔️',
    tags: ['tools', 'software', 'engines', 'workstation', 'equipment']
  },
  {
    id: 'game-engines',
    title: 'Game Engines',
    category: 'Equipment',
    description: 'Compare Unity, Unreal Engine, Godot, GameMaker, Construct 3, and specialized engines.',
    url: 'equipment/game-engines/',
    icon: '⚙️',
    tags: ['unity', 'unreal engine', 'godot', 'gamemaker', 'construct', 'engine']
  },
  {
    id: 'art-tools',
    title: 'Art & Design Tools',
    category: 'Equipment',
    description: 'Blender, Maya, Aseprite, Photoshop, Krita, Substance 3D, Spine, and pixel art software.',
    url: 'equipment/art-tools/',
    icon: '🎨',
    tags: ['blender', 'aseprite', 'photoshop', '3d modeling', '2d art', 'substance', 'spine']
  },
  {
    id: 'audio-tools',
    title: 'Audio Tools',
    category: 'Equipment',
    description: 'Reaper, FMOD, Wwise, Audacity, Ableton Live, FL Studio, and sound effect libraries.',
    url: 'equipment/audio-tools/',
    icon: '🎧',
    tags: ['reaper', 'fmod', 'wwise', 'sound design', 'music', 'sfx', 'daw']
  },
  {
    id: 'project-management',
    title: 'Project Management Tools',
    category: 'Equipment',
    description: 'Trello, Notion, Miro, HacknPlan, Jira, GitHub, PlasticSCM, and team collaboration.',
    url: 'equipment/project-management/',
    icon: '📋',
    tags: ['notion', 'trello', 'jira', 'hacknplan', 'github', 'version control', 'roadmap']
  },

  // Blueprints
  {
    id: 'blueprints',
    title: 'Blueprints Hub',
    category: 'Blueprints',
    description: 'Production-ready templates for game design, studio setup, pitch decks, and press kits.',
    url: 'blueprints/',
    icon: '📐',
    tags: ['templates', 'gdd', 'one pager', 'pitch deck', 'press kit', 'charter']
  },
  {
    id: 'studio-template',
    title: 'Studio Architecture & Setup Template',
    category: 'Blueprints',
    description: 'Strategic guide for indie game studio creation: market validation, corporate setup, W-8BEN-E, capacity modeling, and publisher deal structures.',
    url: 'blueprints/studio-template/',
    icon: '🏢',
    tags: ['studio', 'indie', 'llc', 'governance', 'chain of title', 'steam wishlists', 'publisher agreements', 'recoupment']
  },
  {
    id: 'game-design-doc',
    title: 'Game Design Document (GDD)',
    category: 'Blueprints',
    description: 'Full GDD template covering gameplay mechanics, narrative, art direction, and audio plan.',
    url: 'blueprints/game-design-doc/',
    icon: '📄',
    tags: ['gdd', 'game design document', 'specification', 'mechanics', 'design']
  },
  {
    id: 'one-pager',
    title: 'IGA Game Design One Pager',
    category: 'Blueprints',
    description: 'Concise one-page summary template to pitch your game concept quickly and clearly.',
    url: 'blueprints/one-pager/',
    icon: '📑',
    tags: ['one pager', 'pitch', 'executive summary', 'concept', 'idea']
  },
  {
    id: 'pitch-deck',
    title: 'Publisher Pitch Deck Template',
    category: 'Blueprints',
    description: '12-slide visual narrative blueprint, Three Pillars framework, and cold outreach strategies for pitching publishers and investors.',
    url: 'blueprints/pitch-deck/',
    icon: '📊',
    tags: ['pitch deck', 'publisher', 'funding', 'investors', 'budget', 'slides', 'three pillars', 'outreach']
  },
  {
    id: 'press-kit',
    title: 'Indie Game Press Kit Template',
    category: 'Blueprints',
    description: 'Media kit blueprint for games press, streamers, content creators, and journalists.',
    url: 'blueprints/press-kit/',
    icon: '📰',
    tags: ['press kit', 'dopresskit', 'media', 'streamers', 'pr', 'marketing']
  },

  // Career Guide & Job Boards
  {
    id: 'career-guide',
    title: 'Career Guide Hub',
    category: 'Career Roles',
    description: 'Explore game industry career paths, salary benchmarks, skill requirements, and hiring tips.',
    url: 'career-guide/',
    icon: '🎯',
    tags: ['careers', 'jobs', 'roles', 'salaries', 'hiring', 'industry']
  },
  {
    id: 'job-boards',
    title: 'Game Industry Job Boards',
    category: 'Job Boards',
    description: 'Game dev job boards: Hitmarker, Work With Indies, GamesIndustry.biz, etc.',
    url: 'career-guide/job-boards/',
    icon: '💼',
    tags: ['job boards', 'hitmarker', 'work with indies', 'remote jobs', 'careers', 'hiring']
  },
  {
    id: 'career-resources',
    title: 'Career Resources & Communities',
    category: 'Job Boards',
    description: 'Discord gamedev databases, LinkedIn creators, portfolios, and networking networks.',
    url: 'career-guide/resources/',
    icon: '🌐',
    tags: ['discord', 'linkedin', 'networking', 'communities', 'mentors']
  },

  // Career Roles - Programming
  {
    id: 'role-gameplay-programmer',
    title: 'Gameplay Programmer',
    category: 'Career Roles',
    description: 'Implement character controls, combat systems, game logic, player interactions, and physics.',
    url: 'career-guide/roles/programming/gameplay-programmer/',
    icon: '💻',
    tags: ['programming', 'gameplay', 'c++', 'c#', 'unity', 'unreal', 'mechanics']
  },
  {
    id: 'role-ai-programmer',
    title: 'AI Programmer',
    category: 'Career Roles',
    description: 'Design enemy behaviors, state machines, behavior trees, pathfinding, and NPC routines.',
    url: 'career-guide/roles/programming/ai-programmer/',
    icon: '🤖',
    tags: ['ai', 'artificial intelligence', 'behavior trees', 'pathfinding', 'a*']
  },
  {
    id: 'role-engine-programmer',
    title: 'Engine Programmer',
    category: 'Career Roles',
    description: 'Build core rendering, memory management, low-level architecture, and engine systems.',
    url: 'career-guide/roles/programming/engine-programmer/',
    icon: '🔧',
    tags: ['engine', 'c++', 'rendering', 'performance', 'low level', 'memory']
  },
  {
    id: 'role-graphics-programmer',
    title: 'Graphics Programmer',
    category: 'Career Roles',
    description: 'Develop custom shaders, lighting pipelines, raytracing, HLSL/GLSL, and visual effects rendering.',
    url: 'career-guide/roles/programming/graphics-programmer/',
    icon: '✨',
    tags: ['graphics', 'shaders', 'hlsl', 'glsl', 'vulkan', 'directx', 'rendering']
  },

  // Career Roles - Design
  {
    id: 'role-game-designer',
    title: 'Game Designer',
    category: 'Career Roles',
    description: 'Craft systems, progression models, player emotions, game balance, and gameplay loops.',
    url: 'career-guide/roles/design/game-designer/',
    icon: '🎨',
    tags: ['game designer', 'systems', 'balancing', 'rules', 'mechanics']
  },
  {
    id: 'role-level-designer',
    title: 'Level Designer',
    category: 'Career Roles',
    description: 'Construct environments, blockouts, spatial pacing, encounter design, and environmental storytelling.',
    url: 'career-guide/roles/design/level-designer/',
    icon: '🗺️',
    tags: ['level design', 'whitebox', 'blockout', 'pacing', 'puzzles', 'encounters']
  },
  {
    id: 'role-narrative-designer',
    title: 'Narrative Designer & Writer',
    category: 'Career Roles',
    description: 'Write dialogue, world lore, quest structure, branching stories, and environmental narrative.',
    url: 'career-guide/roles/design/narrative-designer-writer/',
    icon: '✍️',
    tags: ['narrative', 'writer', 'dialogue', 'story', 'quests', 'lore']
  },

  // Career Roles - Art
  {
    id: 'role-concept-artist',
    title: 'Concept Artist',
    category: 'Career Roles',
    description: 'Visualize character designs, environments, props, moodboards, and art style keys.',
    url: 'career-guide/roles/art/concept-artist/',
    icon: '🖼️',
    tags: ['concept art', 'illustration', 'photoshop', 'character design', 'art direction']
  },
  {
    id: 'role-3d-modeling-artist',
    title: '3D Modeling Artist',
    category: 'Career Roles',
    description: 'Create high/low poly 3D assets, UV unwrapping, baking, and hard surface or organic modeling.',
    url: 'career-guide/roles/art/3d-modeling-artist/',
    icon: '🧊',
    tags: ['3d', 'blender', 'maya', 'zbrush', 'modeling', 'texturing']
  },
  {
    id: 'role-character-animator',
    title: 'Character Animator',
    category: 'Career Roles',
    description: 'Animate character locomotion, combat strikes, keyframes, rigging, and facial performances.',
    url: 'career-guide/roles/animation/character-animator/',
    icon: '🏃',
    tags: ['animation', 'character', 'keyframes', 'mocap', 'locomotion', 'rigging']
  },

  // Career Roles - Audio
  {
    id: 'role-sound-designer',
    title: 'Sound Designer',
    category: 'Career Roles',
    description: 'Record, synthesize, and integrate sound effects, weapon impacts, foley, and ambient soundscapes.',
    url: 'career-guide/roles/audio/sound-designer/',
    icon: '🔊',
    tags: ['sound design', 'sfx', 'fmod', 'wwise', 'audio', 'foley']
  },
  {
    id: 'role-composer',
    title: 'Game Music Composer',
    category: 'Career Roles',
    description: 'Compose adaptive soundtracks, interactive music systems, leitmotifs, and orchestral scores.',
    url: 'career-guide/roles/audio/composer/',
    icon: '🎵',
    tags: ['music', 'composer', 'soundtrack', 'adaptive audio', 'score']
  },

  // Career Roles - Production & Business
  {
    id: 'role-game-producer',
    title: 'Game Producer',
    category: 'Career Roles',
    description: 'Manage dev schedules, agile sprints, milestone deliverables, budgets, and team communication.',
    url: 'career-guide/roles/production/game-producer/',
    icon: '📈',
    tags: ['producer', 'scrum', 'agile', 'milestones', 'schedules', 'budget']
  },
  {
    id: 'role-community-manager',
    title: 'Community Manager',
    category: 'Career Roles',
    description: 'Grow Discord servers, engage player communities, handle social channels, and coordinate playtests.',
    url: 'career-guide/roles/marketing/community-manager/',
    icon: '💬',
    tags: ['community', 'discord', 'social media', 'players', 'marketing']
  },

  // About
  {
    id: 'about',
    title: 'About Ready Dev Start & Indie Game Academy',
    category: 'General',
    description: 'Learn about our mission, open source guides, Discord community, and leadership team.',
    url: 'about/',
    icon: '💡',
    tags: ['about', 'indie game academy', 'iga', 'mission', 'discord', 'community']
  }
];


/**
 * Spanish search index (Oleadas 1-2). Quest Logs, Blueprints, Equipment,
 * Tools, About and the Career Guide hubs are published in Spanish and link
 * to /es/...; individual role pages are still English and say so. Keep
 * titles, descriptions and tags in the
 * Spanish a reader who does not speak English will type.
 */
export const searchItemsEs: SearchItem[] = [
  { id: 'es-home', title: 'Ready Dev Start en español', category: 'General', description: 'Wiki gratuita para aprender a hacer videojuegos: guías, herramientas, plantillas y guía de carreras.', url: 'es/', icon: '🏠', tags: ['inicio', 'wiki', 'aprender', 'videojuegos', 'empezar'] },
  { id: 'es-quest-logs', title: 'Cómo hacer un videojuego: guía para empezar (Quest Logs)', category: 'Guías', description: 'Guías paso a paso de los fundamentos, de tu primer prototipo a publicar tu juego.', url: 'es/quest-logs/', icon: '🗺️', tags: ['guías', 'aprender', 'tutoriales', 'fundamentos', 'empezar', 'cómo hacer un videojuego'] },
  { id: 'es-getting-started', title: 'Primeros pasos en desarrollo de videojuegos', category: 'Guías', description: 'Roles, métricas realistas de juegos indie, cómo elegir motor y cómo terminar tu primer proyecto.', url: 'es/quest-logs/getting-started/', icon: '🚀', tags: ['empezar', 'principiante', 'primer juego', 'motor', 'roles'] },
  { id: 'es-game-design-101', title: 'Diseño de juegos 101: fundamentos de game design', category: 'Guías', description: 'El marco MDA, pilares de diseño, el loop central y cómo evitar que el alcance se coma tu juego.', url: 'es/quest-logs/game-design-101/', icon: '🧩', tags: ['diseño', 'game design', 'mecánicas', 'loop', 'mda', 'pilares'] },
  { id: 'es-first-game', title: 'Cómo hacer tu primer juego', category: 'Guías', description: 'Elige un primer proyecto que puedas terminar, sigue la lista de hitos y evita quemarte.', url: 'es/quest-logs/your-first-game/', icon: '🕹️', tags: ['primer juego', 'prototipo', 'alcance', 'terminar', 'hitos'] },
  { id: 'es-publishing', title: 'Cómo publicar tu juego indie', category: 'Guías', description: 'Steam, itch.io, consolas y móvil: qué pide cada plataforma para publicar.', url: 'es/quest-logs/publishing-guide/', icon: '📦', tags: ['publicar', 'steam', 'itch.io', 'lanzamiento', 'vender', 'tiendas'] },
  { id: 'es-equipment', title: 'Herramientas de desarrollo de videojuegos', category: 'Herramientas', description: 'Motores, arte, audio y gestión de proyectos comparados para devs indie.', url: 'es/equipment/', icon: '⚔️', tags: ['herramientas', 'software', 'arte', 'audio', 'equipo'] },
  { id: 'es-engines', title: 'Motores de juego comparados: Unity, Godot, Unreal', category: 'Herramientas', description: 'Ventajas, costos y qué motor te conviene para 2D, 3D o sin código.', url: 'es/equipment/game-engines/', icon: '⚙️', tags: ['motor', 'unity', 'godot', 'unreal', 'gamemaker', 'engine'] },
  { id: 'es-art-tools', title: 'Herramientas de arte para videojuegos', category: 'Herramientas', description: 'Pixel art, animación, ilustración 2D y modelado 3D: qué usa cada quien y cuánto cuesta.', url: 'es/equipment/art-tools/', icon: '🎨', tags: ['arte', 'pixel art', 'aseprite', 'blender', 'animación', '3d'] },
  { id: 'es-audio-tools', title: 'Herramientas de audio para videojuegos', category: 'Herramientas', description: 'Componer música y crear efectos de sonido, de DAW gratuitos a diseño de sonido.', url: 'es/equipment/audio-tools/', icon: '🎧', tags: ['audio', 'música', 'sonido', 'fmod', 'wwise', 'reaper'] },
  { id: 'es-project-management', title: 'Gestión de proyectos y control de versiones', category: 'Herramientas', description: 'Control de versiones, tareas y gestión para equipos indie, con costos y usos.', url: 'es/equipment/project-management/', icon: '📋', tags: ['gestión', 'proyectos', 'git', 'trello', 'notion', 'hacknplan'] },
  { id: 'es-planning', title: 'Cómo planificar tu videojuego', category: 'Herramientas', description: 'Planificación práctica para equipos indie: alcance, hitos, herramientas y plantillas copiables.', url: 'es/equipment/project-management/planning/', icon: '🗓️', tags: ['planificación', 'planificar', 'alcance', 'hitos', 'cronograma'] },
  { id: 'es-blueprints', title: 'Plantillas gratuitas para videojuegos', category: 'Plantillas', description: 'Documento de diseño de juego (GDD), one-pager, pitch deck, press kit y estudio.', url: 'es/blueprints/', icon: '📐', tags: ['plantillas', 'gdd', 'pitch', 'press kit', 'descargar'] },
  { id: 'es-gdd', title: 'Plantilla gratuita de documento de diseño de juego (GDD)', category: 'Plantillas', description: 'Descarga la plantilla de GDD en español y qué va en cada sección.', url: 'es/blueprints/game-design-doc/', icon: '📄', tags: ['gdd', 'documento de diseño', 'plantilla', 'descargar'] },
  { id: 'es-one-pager', title: 'Plantilla de one-pager de diseño de juego', category: 'Plantillas', description: 'Resume la visión y las mecánicas de tu juego en una página, en español.', url: 'es/blueprints/one-pager/', icon: '📄', tags: ['one pager', 'resumen', 'una página', 'plantilla'] },
  { id: 'es-pitch-deck', title: 'Cómo hacer un pitch deck de videojuego', category: 'Plantillas', description: 'La estructura de 12 a 15 láminas que publishers e inversores sí leen.', url: 'es/blueprints/pitch-deck/', icon: '🎤', tags: ['pitch deck', 'publisher', 'inversores', 'presentación'] },
  { id: 'es-press-kit', title: 'Press kit para tu juego y plantilla de nota de prensa', category: 'Plantillas', description: 'Qué incluir para que prensa y creadores cubran tu juego, con plantilla en español.', url: 'es/blueprints/press-kit/', icon: '📰', tags: ['press kit', 'prensa', 'nota de prensa', 'creadores'] },
  { id: 'es-studio', title: 'Cómo crear tu estudio de videojuegos indie', category: 'Plantillas', description: 'Validar la idea, identidad, estructura legal, impuestos, roles y operación.', url: 'es/blueprints/studio-template/', icon: '🏢', tags: ['estudio', 'empresa', 'fundar', 'legal', 'impuestos'] },
  { id: 'es-tools', title: 'Herramientas populares gratuitas', category: 'Herramientas', description: 'Herramientas y plantillas gratuitas para crear, planificar y lanzar tu juego.', url: 'es/tools/', icon: '🧰', tags: ['herramientas', 'gratis', 'utilidades'] },
  { id: 'es-auditor', title: 'Auditor de página y wishlists de Steam', category: 'Herramientas', description: 'Revisa tu página de Steam: puntaje, percentil de género y qué mejorar antes del lanzamiento.', url: 'es/tools/steam-auditor/', icon: '🚀', tags: ['steam', 'wishlists', 'página', 'marketing', 'auditor'] },
  { id: 'es-about', title: 'Acerca de Ready Dev Start', category: 'General', description: 'Qué es esta wiki gratuita y quién la hace.', url: 'es/about/', icon: '💡', tags: ['acerca de', 'indie game academy', 'iga', 'comunidad'] },
  { id: 'es-career', title: 'Cómo conseguir trabajo en videojuegos: guía de carreras', category: 'Carreras', description: '67 roles en 10 disciplinas, páginas de empleo y recursos para prepararte.', url: 'es/career-guide/', icon: '🎯', tags: ['trabajo', 'empleo', 'roles', 'carrera', 'portafolio', 'cómo conseguir trabajo'] },
  { id: 'es-roles', title: 'Trabajos en videojuegos: los 67 roles por disciplina', category: 'Carreras', description: 'Qué hace cada rol, qué aprender primero y cómo entrar a la industria.', url: 'es/career-guide/roles/', icon: '🎭', tags: ['roles', 'trabajos', 'disciplinas', 'empleo'] },
  { id: 'es-job-boards', title: 'Dónde buscar trabajo en videojuegos: páginas de empleo', category: 'Carreras', description: 'Dónde se publican los empleos de la industria, incluidos remotos.', url: 'es/career-guide/job-boards/', icon: '💼', tags: ['trabajo', 'empleo', 'vacantes', 'remoto', 'buscar trabajo'] },
  { id: 'es-career-resources', title: 'Recursos gratuitos para trabajar en videojuegos', category: 'Carreras', description: 'Contactos, mentorías, portafolio y consejos para buscar empleo en la industria.', url: 'es/career-guide/resources/', icon: '📚', tags: ['recursos', 'mentoría', 'portafolio', 'contactos', 'networking'] },
  { id: 'es-roles-design', title: 'Cómo ser diseñador de videojuegos', category: 'Carreras', description: 'Roles de diseño: game designer, level designer, narrativa, sistemas y UX/UI.', url: 'es/career-guide/roles/design/', icon: '🧩', tags: ['diseñador', 'game designer', 'diseño', 'niveles'] },
  { id: 'es-roles-programming', title: 'Cómo ser programador de videojuegos', category: 'Carreras', description: 'Roles de programación: gameplay, motor, gráficos, red, herramientas e IA.', url: 'es/career-guide/roles/programming/', icon: '💻', tags: ['programador', 'programación', 'código', 'gameplay programmer'] },
  { id: 'es-roles-art', title: 'Trabajos de arte en videojuegos', category: 'Carreras', description: 'Roles de artista: concepto, personajes, entornos, iluminación, texturas y VFX.', url: 'es/career-guide/roles/art/', icon: '🎨', tags: ['arte', 'artista', 'concept artist', '3d'] },
  { id: 'es-roles-animation', title: 'Cómo ser animador de videojuegos', category: 'Carreras', description: 'Roles de animación: personajes, cinemáticas, captura de movimiento y rigging.', url: 'es/career-guide/roles/animation/', icon: '🎬', tags: ['animador', 'animación', 'rigging', 'mocap'] },
  { id: 'es-roles-audio', title: 'Trabajos de audio y música en videojuegos', category: 'Carreras', description: 'Composición, diseño de sonido, voces y programación de audio.', url: 'es/career-guide/roles/audio/', icon: '🎵', tags: ['audio', 'música', 'sonido', 'compositor'] },
  { id: 'es-roles-marketing', title: 'Marketing de videojuegos: roles', category: 'Carreras', description: 'Comunidad, redes sociales, contenido, campañas y relaciones públicas.', url: 'es/career-guide/roles/marketing/', icon: '📣', tags: ['marketing', 'community manager', 'redes sociales'] },
  { id: 'es-roles-production', title: 'Producción de videojuegos: roles de productor', category: 'Carreras', description: 'Productores y gestión de proyectos: cronogramas, presupuestos y equipos.', url: 'es/career-guide/roles/production/', icon: '📊', tags: ['productor', 'producción', 'proyectos'] },
  { id: 'es-roles-qa', title: 'Cómo trabajar en QA de videojuegos', category: 'Carreras', description: 'Pruebas de calidad: playtester, QA analyst, QA engineer y localización.', url: 'es/career-guide/roles/qa/', icon: '🔍', tags: ['qa', 'pruebas', 'tester', 'calidad'] },
  { id: 'es-roles-business', title: 'Negocios en videojuegos: roles comerciales', category: 'Carreras', description: 'Producto, desarrollo de negocios, finanzas, legal y recursos humanos.', url: 'es/career-guide/roles/business/', icon: '💼', tags: ['negocios', 'producto', 'finanzas', 'legal'] },
  { id: 'es-roles-infrastructure', title: 'Infraestructura y LiveOps en videojuegos', category: 'Carreras', description: 'Juegos en vivo tras el lanzamiento: servidores, datos y soporte.', url: 'es/career-guide/roles/infrastructure/', icon: '🖧', tags: ['liveops', 'datos', 'servidores', 'soporte'] },
];
