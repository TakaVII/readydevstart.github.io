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

  // Genre Guides
  {
    id: 'genre-guides',
    title: 'Genre Guides',
    category: 'Genre Guides',
    description: 'How to make a specific kind of game, from first decision to publishing. Start with the 2D platformer guide.',
    url: 'guides/',
    icon: '🧭',
    tags: ['genre guides', 'how to make a game', 'game genre', 'platformer', '2d platformer']
  },
  {
    id: '2d-platformer-guide',
    title: 'How to Make a 2D Platformer',
    category: 'Genre Guides',
    description: 'Scope, engine, jump feel, level design, playtesting and whether a 2D platformer is worth selling on Steam.',
    url: 'guides/how-to-make-a-2d-platformer/',
    icon: '🎮',
    tags: ['2d platformer', 'platformer', 'how to make a platformer', 'jump', 'coyote time', 'level design', 'steam', 'godot']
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
 * Spanish search index (Oleadas 1-3). Everything is published in Spanish
 * and links to /es/..., including the 67 individual role pages. Keep
 * titles, descriptions and tags in the Spanish a reader who does not
 * speak English will type; role entries carry both the Spanish name and
 * the English job title as tags.
 */
export const searchItemsEs: SearchItem[] = [
  { id: 'es-home', title: 'Ready Dev Start en español', category: 'General', description: 'Wiki gratuita para aprender a hacer videojuegos: guías, herramientas, plantillas y guía de carreras.', url: 'es/', icon: '🏠', tags: ['inicio', 'wiki', 'aprender', 'videojuegos', 'empezar'] },
  { id: 'es-quest-logs', title: 'Cómo hacer un videojuego: guía para empezar (Quest Logs)', category: 'Guías', description: 'Guías paso a paso de los fundamentos, de tu primer prototipo a publicar tu juego.', url: 'es/quest-logs/', icon: '🗺️', tags: ['guías', 'aprender', 'tutoriales', 'fundamentos', 'empezar', 'cómo hacer un videojuego'] },
  { id: 'es-getting-started', title: 'Primeros pasos en desarrollo de videojuegos', category: 'Guías', description: 'Roles, métricas realistas de juegos indie, cómo elegir motor y cómo terminar tu primer proyecto.', url: 'es/quest-logs/getting-started/', icon: '🚀', tags: ['empezar', 'principiante', 'primer juego', 'motor', 'roles'] },
  { id: 'es-game-design-101', title: 'Diseño de juegos 101: fundamentos de game design', category: 'Guías', description: 'El marco MDA, pilares de diseño, el loop central y cómo evitar que el alcance se coma tu juego.', url: 'es/quest-logs/game-design-101/', icon: '🧩', tags: ['diseño', 'game design', 'mecánicas', 'loop', 'mda', 'pilares'] },
  { id: 'es-first-game', title: 'Cómo hacer tu primer juego', category: 'Guías', description: 'Elige un primer proyecto que puedas terminar, sigue la lista de hitos y evita quemarte.', url: 'es/quest-logs/your-first-game/', icon: '🕹️', tags: ['primer juego', 'prototipo', 'alcance', 'terminar', 'hitos'] },
  { id: 'es-publishing', title: 'Cómo publicar tu juego indie', category: 'Guías', description: 'Steam, itch.io, consolas y móvil: qué pide cada plataforma para publicar.', url: 'es/quest-logs/publishing-guide/', icon: '📦', tags: ['publicar', 'steam', 'itch.io', 'lanzamiento', 'vender', 'tiendas'] },
  { id: 'es-genre-guides', title: 'Guías por género', category: 'Guías por género', description: 'Cómo hacer un tipo concreto de juego, de la primera decisión a publicarlo. Empieza con el juego de plataformas 2D.', url: 'es/guias/', icon: '🧭', tags: ['guías por género', 'cómo hacer un juego', 'género', 'juego de plataformas', 'platformer'] },
  { id: 'es-2d-platformer-guide', title: 'Cómo hacer un juego de plataformas 2D (platformer)', category: 'Guías por género', description: 'Alcance, motor, salto, diseño de niveles, pruebas con jugadores y si vale la pena venderlo en Steam.', url: 'es/guias/como-hacer-un-platformer-2d/', icon: '🎮', tags: ['juego de plataformas', 'platformer', 'platformer 2d', 'cómo hacer un platformer', 'salto', 'coyote time', 'diseño de niveles', 'steam', 'godot'] },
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
  { id: 'es-role-animation-character-animator', title: "Cómo ser animador de personajes (Character Animator)", category: 'Carreras', description: "Qué hace un animador de personajes en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/animation/character-animator/', icon: '🎬', tags: ["animador de personajes","character animator","trabajo","rol","animación"] },
  { id: 'es-role-animation-cinematic-animator', title: "Cómo ser animador de cinemáticas (Cinematic Animator)", category: 'Carreras', description: "Qué hace un animador de cinemáticas en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/animation/cinematic-animator/', icon: '🎬', tags: ["animador de cinemáticas","cinematic animator","trabajo","rol","animación"] },
  { id: 'es-role-animation-motion-capture-artist', title: "Cómo ser artista de captura de movimiento (Motion Capture Artist)", category: 'Carreras', description: "Qué hace un artista de captura de movimiento en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/animation/motion-capture-artist/', icon: '🎬', tags: ["artista de captura de movimiento","motion capture artist","trabajo","rol","animación"] },
  { id: 'es-role-animation-rigging-artist', title: "Cómo ser artista de rigging (Rigging Artist)", category: 'Carreras', description: "Qué hace un artista de rigging en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/animation/rigging-artist/', icon: '🎬', tags: ["artista de rigging","rigging artist","trabajo","rol","animación"] },
  { id: 'es-role-animation-technical-animator', title: "Cómo ser animador técnico (Technical Animator)", category: 'Carreras', description: "Qué hace un animador técnico en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/animation/technical-animator/', icon: '🎬', tags: ["animador técnico","technical animator","trabajo","rol","animación"] },
  { id: 'es-role-animation-ux-ui-animator', title: "Cómo ser animador de interfaces (UX/UI Animator)", category: 'Carreras', description: "Qué hace un animador de interfaces en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/animation/ux-ui-animator/', icon: '🎬', tags: ["animador de interfaces","ux/ui animator","trabajo","rol","animación"] },
  { id: 'es-role-animation-vfx-animator', title: "Cómo ser animador de efectos visuales (VFX Animator)", category: 'Carreras', description: "Qué hace un animador de efectos visuales en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/animation/vfx-animator/', icon: '🎬', tags: ["animador de efectos visuales","vfx animator","trabajo","rol","animación"] },
  { id: 'es-role-audio-audio-producer', title: "Cómo ser productor de audio (Audio Producer)", category: 'Carreras', description: "Qué hace un productor de audio en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/audio/audio-producer/', icon: '🎵', tags: ["productor de audio","audio producer","trabajo","rol","audio y música"] },
  { id: 'es-role-audio-composer', title: "Cómo ser compositor de videojuegos (Composer)", category: 'Carreras', description: "Qué hace un compositor de videojuegos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/audio/composer/', icon: '🎵', tags: ["compositor de videojuegos","composer","trabajo","rol","audio y música"] },
  { id: 'es-role-audio-foley-artist', title: "Cómo ser artista de foley (Foley Artist)", category: 'Carreras', description: "Qué hace un artista de foley en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/audio/foley-artist/', icon: '🎵', tags: ["artista de foley","foley artist","trabajo","rol","audio y música"] },
  { id: 'es-role-audio-sound-designer', title: "Cómo ser diseñador de sonido (Sound Designer)", category: 'Carreras', description: "Qué hace un diseñador de sonido en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/audio/sound-designer/', icon: '🎵', tags: ["diseñador de sonido","sound designer","trabajo","rol","audio y música"] },
  { id: 'es-role-audio-voiceover-artist', title: "Cómo ser actor de voz (Voiceover Artist)", category: 'Carreras', description: "Qué hace un actor de voz en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/audio/voiceover-artist/', icon: '🎵', tags: ["actor de voz","voiceover artist","trabajo","rol","audio y música"] },
  { id: 'es-role-art-3d-modeling-artist', title: "Cómo ser artista de modelado 3D (3D Modeling Artist)", category: 'Carreras', description: "Qué hace un artista de modelado 3D en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/3d-modeling-artist/', icon: '🎨', tags: ["artista de modelado 3D","3d modeling artist","trabajo","rol","arte"] },
  { id: 'es-role-art-character-artist', title: "Cómo ser artista de personajes (Character Artist)", category: 'Carreras', description: "Qué hace un artista de personajes en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/character-artist/', icon: '🎨', tags: ["artista de personajes","character artist","trabajo","rol","arte"] },
  { id: 'es-role-art-concept-artist', title: "Cómo ser artista conceptual (Concept Artist)", category: 'Carreras', description: "Qué hace un artista conceptual en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/concept-artist/', icon: '🎨', tags: ["artista conceptual","concept artist","trabajo","rol","arte"] },
  { id: 'es-role-art-environment-artist', title: "Cómo ser artista de entornos (Environment Artist)", category: 'Carreras', description: "Qué hace un artista de entornos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/environment-artist/', icon: '🎨', tags: ["artista de entornos","environment artist","trabajo","rol","arte"] },
  { id: 'es-role-art-lighting-artist', title: "Cómo ser artista de iluminación (Lighting Artist)", category: 'Carreras', description: "Qué hace un artista de iluminación en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/lighting-artist/', icon: '🎨', tags: ["artista de iluminación","lighting artist","trabajo","rol","arte"] },
  { id: 'es-role-art-storyboard-artist', title: "Cómo ser artista de storyboard (Storyboard Artist)", category: 'Carreras', description: "Qué hace un artista de storyboard en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/storyboard-artist/', icon: '🎨', tags: ["artista de storyboard","storyboard artist","trabajo","rol","arte"] },
  { id: 'es-role-art-technical-artist', title: "Cómo ser artista técnico (Technical Artist)", category: 'Carreras', description: "Qué hace un artista técnico en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/technical-artist/', icon: '🎨', tags: ["artista técnico","technical artist","trabajo","rol","arte"] },
  { id: 'es-role-art-texture-artist', title: "Cómo ser artista de texturas (Texture Artist)", category: 'Carreras', description: "Qué hace un artista de texturas en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/texture-artist/', icon: '🎨', tags: ["artista de texturas","texture artist","trabajo","rol","arte"] },
  { id: 'es-role-art-ux-ui-artist', title: "Cómo ser artista UX/UI (UX/UI Artist)", category: 'Carreras', description: "Qué hace un artista UX/UI en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/ux-ui-artist/', icon: '🎨', tags: ["artista UX/UI","ux/ui artist","trabajo","rol","arte"] },
  { id: 'es-role-art-vfx-artist', title: "Cómo ser artista de efectos visuales (VFX Artist)", category: 'Carreras', description: "Qué hace un artista de efectos visuales en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/art/vfx-artist/', icon: '🎨', tags: ["artista de efectos visuales","vfx artist","trabajo","rol","arte"] },
  { id: 'es-role-design-game-designer', title: "Cómo ser diseñador de juegos (Game Designer)", category: 'Carreras', description: "Qué hace un diseñador de juegos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/design/game-designer/', icon: '🧩', tags: ["diseñador de juegos","game designer","trabajo","rol","diseño de videojuegos"] },
  { id: 'es-role-design-gameplay-designer', title: "Cómo ser diseñador de jugabilidad (Gameplay Designer)", category: 'Carreras', description: "Qué hace un diseñador de jugabilidad en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/design/gameplay-designer/', icon: '🧩', tags: ["diseñador de jugabilidad","gameplay designer","trabajo","rol","diseño de videojuegos"] },
  { id: 'es-role-design-level-designer', title: "Cómo ser diseñador de niveles (Level Designer)", category: 'Carreras', description: "Qué hace un diseñador de niveles en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/design/level-designer/', icon: '🧩', tags: ["diseñador de niveles","level designer","trabajo","rol","diseño de videojuegos"] },
  { id: 'es-role-design-narrative-designer-writer', title: "Cómo ser diseñador narrativo (Narrative Designer/Writer)", category: 'Carreras', description: "Qué hace un diseñador narrativo en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/design/narrative-designer-writer/', icon: '🧩', tags: ["diseñador narrativo","narrative designer/writer","trabajo","rol","diseño de videojuegos"] },
  { id: 'es-role-design-system-designer', title: "Cómo ser diseñador de sistemas (System Designer)", category: 'Carreras', description: "Qué hace un diseñador de sistemas en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/design/system-designer/', icon: '🧩', tags: ["diseñador de sistemas","system designer","trabajo","rol","diseño de videojuegos"] },
  { id: 'es-role-design-technical-designer', title: "Cómo ser diseñador técnico (Technical Designer)", category: 'Carreras', description: "Qué hace un diseñador técnico en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/design/technical-designer/', icon: '🧩', tags: ["diseñador técnico","technical designer","trabajo","rol","diseño de videojuegos"] },
  { id: 'es-role-design-ux-ui-designer', title: "Cómo ser diseñador de experiencia e interfaz (UX/UI Designer)", category: 'Carreras', description: "Qué hace un diseñador de experiencia e interfaz en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/design/ux-ui-designer/', icon: '🧩', tags: ["diseñador de experiencia e interfaz","ux/ui designer","trabajo","rol","diseño de videojuegos"] },
  { id: 'es-role-qa-localization-tester', title: "Cómo ser tester de localización (Localization Tester)", category: 'Carreras', description: "Qué hace un tester de localización en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/qa/localization-tester/', icon: '🔍', tags: ["tester de localización","localization tester","trabajo","rol","qa y pruebas de calidad"] },
  { id: 'es-role-qa-playtester', title: "Cómo ser probador de juego (Playtester)", category: 'Carreras', description: "Qué hace un probador de juego en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/qa/playtester/', icon: '🔍', tags: ["probador de juego","playtester","trabajo","rol","qa y pruebas de calidad"] },
  { id: 'es-role-qa-qa-analyst', title: "Cómo ser analista de QA (QA Analyst)", category: 'Carreras', description: "Qué hace un analista de QA en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/qa/qa-analyst/', icon: '🔍', tags: ["analista de QA","qa analyst","trabajo","rol","qa y pruebas de calidad"] },
  { id: 'es-role-qa-qa-engineer', title: "Cómo ser ingeniero de QA (QA Engineer)", category: 'Carreras', description: "Qué hace un ingeniero de QA en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/qa/qa-engineer/', icon: '🔍', tags: ["ingeniero de QA","qa engineer","trabajo","rol","qa y pruebas de calidad"] },
  { id: 'es-role-infrastructure-customer-support-specialist', title: "Cómo ser agente de soporte al jugador (Customer Support Specialist)", category: 'Carreras', description: "Qué hace un agente de soporte al jugador en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/infrastructure/customer-support-specialist/', icon: '🖧', tags: ["agente de soporte al jugador","customer support specialist","trabajo","rol","infraestructura y liveops"] },
  { id: 'es-role-infrastructure-data-analyst', title: "Cómo ser analista de datos (Data Analyst)", category: 'Carreras', description: "Qué hace un analista de datos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/infrastructure/data-analyst/', icon: '🖧', tags: ["analista de datos","data analyst","trabajo","rol","infraestructura y liveops"] },
  { id: 'es-role-infrastructure-data-scientist', title: "Cómo ser científico de datos (Data Scientist)", category: 'Carreras', description: "Qué hace un científico de datos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/infrastructure/data-scientist/', icon: '🖧', tags: ["científico de datos","data scientist","trabajo","rol","infraestructura y liveops"] },
  { id: 'es-role-infrastructure-liveops-engineer', title: "Cómo ser ingeniero LiveOps (LiveOps Engineer)", category: 'Carreras', description: "Qué hace un ingeniero LiveOps en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/infrastructure/liveops-engineer/', icon: '🖧', tags: ["ingeniero LiveOps","liveops engineer","trabajo","rol","infraestructura y liveops"] },
  { id: 'es-role-marketing-campaign-specialist', title: "Cómo ser especialista en campañas (Campaign Specialist)", category: 'Carreras', description: "Qué hace un especialista en campañas en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/marketing/campaign-specialist/', icon: '📣', tags: ["especialista en campañas","campaign specialist","trabajo","rol","marketing de videojuegos"] },
  { id: 'es-role-marketing-community-manager', title: "Cómo ser gestor de comunidad (Community Manager)", category: 'Carreras', description: "Qué hace un gestor de comunidad en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/marketing/community-manager/', icon: '📣', tags: ["gestor de comunidad","community manager","trabajo","rol","marketing de videojuegos"] },
  { id: 'es-role-marketing-content-marketer', title: "Cómo ser especialista en contenidos (Content Marketer)", category: 'Carreras', description: "Qué hace un especialista en contenidos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/marketing/content-marketer/', icon: '📣', tags: ["especialista en contenidos","content marketer","trabajo","rol","marketing de videojuegos"] },
  { id: 'es-role-marketing-influencer-marketer', title: "Cómo ser especialista en influencers (Influencer Marketer)", category: 'Carreras', description: "Qué hace un especialista en influencers en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/marketing/influencer-marketer/', icon: '📣', tags: ["especialista en influencers","influencer marketer","trabajo","rol","marketing de videojuegos"] },
  { id: 'es-role-marketing-performance-marketer', title: "Cómo ser especialista en publicidad por resultados (Performance Marketer)", category: 'Carreras', description: "Qué hace un especialista en publicidad por resultados en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/marketing/performance-marketer/', icon: '📣', tags: ["especialista en publicidad por resultados","performance marketer","trabajo","rol","marketing de videojuegos"] },
  { id: 'es-role-marketing-pr-specialist', title: "Cómo ser especialista en relaciones públicas (PR Specialist)", category: 'Carreras', description: "Qué hace un especialista en relaciones públicas en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/marketing/pr-specialist/', icon: '📣', tags: ["especialista en relaciones públicas","pr specialist","trabajo","rol","marketing de videojuegos"] },
  { id: 'es-role-marketing-social-media-specialist', title: "Cómo ser especialista en redes sociales (Social Media Specialist)", category: 'Carreras', description: "Qué hace un especialista en redes sociales en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/marketing/social-media-specialist/', icon: '📣', tags: ["especialista en redes sociales","social media specialist","trabajo","rol","marketing de videojuegos"] },
  { id: 'es-role-production-executive-producer', title: "Cómo ser productor ejecutivo (Executive Producer)", category: 'Carreras', description: "Qué hace un productor ejecutivo en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/production/executive-producer/', icon: '📊', tags: ["productor ejecutivo","executive producer","trabajo","rol","producción"] },
  { id: 'es-role-production-game-producer', title: "Cómo ser productor de juegos (Game Producer)", category: 'Carreras', description: "Qué hace un productor de juegos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/production/game-producer/', icon: '📊', tags: ["productor de juegos","game producer","trabajo","rol","producción"] },
  { id: 'es-role-production-operations-manager', title: "Cómo ser gerente de operaciones (Operations Manager)", category: 'Carreras', description: "Qué hace un gerente de operaciones en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/production/operations-manager/', icon: '📊', tags: ["gerente de operaciones","operations manager","trabajo","rol","producción"] },
  { id: 'es-role-production-project-manager', title: "Cómo ser gerente de proyectos (Project Manager)", category: 'Carreras', description: "Qué hace un gerente de proyectos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/production/project-manager/', icon: '📊', tags: ["gerente de proyectos","project manager","trabajo","rol","producción"] },
  { id: 'es-role-production-publishing-manager', title: "Cómo ser gerente de publicación (Publishing Manager/Producer)", category: 'Carreras', description: "Qué hace un gerente de publicación en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/production/publishing-manager/', icon: '📊', tags: ["gerente de publicación","publishing manager/producer","trabajo","rol","producción"] },
  { id: 'es-role-business-business-development-executive', title: "Cómo ser ejecutivo de desarrollo de negocios (Business Development Executive)", category: 'Carreras', description: "Qué hace un ejecutivo de desarrollo de negocios en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/business/business-development-executive/', icon: '💼', tags: ["ejecutivo de desarrollo de negocios","business development executive","trabajo","rol","negocios"] },
  { id: 'es-role-business-financial-specialist', title: "Cómo ser especialista financiero (Financial Specialist)", category: 'Carreras', description: "Qué hace un especialista financiero en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/business/financial-specialist/', icon: '💼', tags: ["especialista financiero","financial specialist","trabajo","rol","negocios"] },
  { id: 'es-role-business-human-resources-specialist', title: "Cómo ser especialista en recursos humanos (Human Resources Specialist)", category: 'Carreras', description: "Qué hace un especialista en recursos humanos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/business/human-resources-specialist/', icon: '💼', tags: ["especialista en recursos humanos","human resources specialist","trabajo","rol","negocios"] },
  { id: 'es-role-business-office-studio-manager', title: "Cómo ser gerente de oficina y estudio (Office/Studio Manager)", category: 'Carreras', description: "Qué hace un gerente de oficina y estudio en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/business/office-studio-manager/', icon: '💼', tags: ["gerente de oficina y estudio","office/studio manager","trabajo","rol","negocios"] },
  { id: 'es-role-business-product-manager', title: "Cómo ser gerente de producto (Product Manager)", category: 'Carreras', description: "Qué hace un gerente de producto en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/business/product-manager/', icon: '💼', tags: ["gerente de producto","product manager","trabajo","rol","negocios"] },
  { id: 'es-role-business-specialist-lawyer', title: "Cómo ser abogado especialista (Specialist Lawyer)", category: 'Carreras', description: "Qué hace un abogado especialista en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/business/specialist-lawyer/', icon: '💼', tags: ["abogado especialista","specialist lawyer","trabajo","rol","negocios"] },
  { id: 'es-role-business-user-acquisition-specialist', title: "Cómo ser especialista en adquisición de jugadores (User Acquisition Specialist)", category: 'Carreras', description: "Qué hace un especialista en adquisición de jugadores en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/business/user-acquisition-specialist/', icon: '💼', tags: ["especialista en adquisición de jugadores","user acquisition specialist","trabajo","rol","negocios"] },
  { id: 'es-role-programming-ai-programmer', title: "Cómo ser programador de IA (AI Programmer)", category: 'Carreras', description: "Qué hace un programador de IA en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/ai-programmer/', icon: '💻', tags: ["programador de IA","ai programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-audio-programmer', title: "Cómo ser programador de audio (Audio Programmer)", category: 'Carreras', description: "Qué hace un programador de audio en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/audio-programmer/', icon: '💻', tags: ["programador de audio","audio programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-engine-programmer', title: "Cómo ser programador de motor de juego (Engine Programmer)", category: 'Carreras', description: "Qué hace un programador de motor de juego en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/engine-programmer/', icon: '💻', tags: ["programador de motor de juego","engine programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-gameplay-programmer', title: "Cómo ser programador de jugabilidad (Gameplay Programmer)", category: 'Carreras', description: "Qué hace un programador de jugabilidad en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/gameplay-programmer/', icon: '💻', tags: ["programador de jugabilidad","gameplay programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-generalist-programmer', title: "Cómo ser programador generalista (Generalist Programmer)", category: 'Carreras', description: "Qué hace un programador generalista en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/generalist-programmer/', icon: '💻', tags: ["programador generalista","generalist programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-graphics-programmer', title: "Cómo ser programador de gráficos (Graphics Programmer)", category: 'Carreras', description: "Qué hace un programador de gráficos en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/graphics-programmer/', icon: '💻', tags: ["programador de gráficos","graphics programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-network-engineer', title: "Cómo ser ingeniero de red (Network Engineer)", category: 'Carreras', description: "Qué hace un ingeniero de red en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/network-engineer/', icon: '💻', tags: ["ingeniero de red","network engineer","trabajo","rol","programación"] },
  { id: 'es-role-programming-physics-programmer', title: "Cómo ser programador de física (Physics Programmer)", category: 'Carreras', description: "Qué hace un programador de física en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/physics-programmer/', icon: '💻', tags: ["programador de física","physics programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-tools-programmer', title: "Cómo ser programador de herramientas (Tools Programmer)", category: 'Carreras', description: "Qué hace un programador de herramientas en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/tools-programmer/', icon: '💻', tags: ["programador de herramientas","tools programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-ux-ui-programmer', title: "Cómo ser programador de interfaz y experiencia de usuario (UX/UI Programmer)", category: 'Carreras', description: "Qué hace un programador de interfaz y experiencia de usuario en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/ux-ui-programmer/', icon: '💻', tags: ["programador de interfaz y experiencia de usuario","ux/ui programmer","trabajo","rol","programación"] },
  { id: 'es-role-programming-vr-programmer', title: "Cómo ser programador de realidad virtual (VR Programmer)", category: 'Carreras', description: "Qué hace un programador de realidad virtual en videojuegos, habilidades, pasos para llegar al rol y qué poner en tu portafolio.", url: 'es/career-guide/roles/programming/vr-programmer/', icon: '💻', tags: ["programador de realidad virtual","vr programmer","trabajo","rol","programación"] },
];
