import type { RolePageEs } from "../rolePagesEs";

/** Roles de programación en español (Oleada 3). Nombre del rol en inglés, como en las ofertas, con equivalencia en español. */
export const programmingEs: RolePageEs[] = [
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "ai-programmer",
    name: "AI Programmer",
    esName: "programador de IA",
    title: "Cómo ser programador de IA (AI programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de IA (AI programmer; AI es la sigla en inglés de IA, inteligencia artificial) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de IA (AI programmer; AI es la sigla en inglés de IA, inteligencia artificial) programa cómo los enemigos y los personajes no jugables (NPC) deciden, se mueven y reaccionan: percepción, búsqueda de rutas, máquinas de estados, árboles de comportamiento y ajuste de la dificultad. En su mayoría no es IA generativa ni aprendizaje automático: es lógica de enemigos hecha a mano, para tener oponentes que se entiendan y se sientan justos, no perfectos. Aquí, agentes son los personajes o enemigos del juego que controla el código, no chatbots.",
    responsibilities: [
      "Definir las metas y los comportamientos de la IA para personajes, enemigos y entornos, creando algoritmos y árboles de decisión que gobiernen sus acciones y reacciones.",
      "Crear sistemas de toma de decisiones como máquinas de estados finitos, árboles de comportamiento, IA de utilidad (el personaje puntúa sus opciones y elige la mejor) y planificación orientada a metas (GOAP: el personaje arma un plan de acciones para lograr una meta).",
      "Implementar la búsqueda de rutas y la navegación con A* (algoritmo que busca la ruta más corta) y mallas de navegación, además de comportamientos de steering (guiado: perseguir, huir, esquivar) para que los agentes se muevan de forma creíble por los niveles.",
      "Programar sistemas de percepción como vista, oído y memoria, para que los personajes no jugables noten al jugador y reaccionen de formas claras y justas.",
      "Integrar el código de IA con el motor del juego para que los agentes de IA interactúen bien con la física, la animación, el entorno y las acciones del jugador.",
      "Ajustar los algoritmos de IA y el uso de recursos para lograr el comportamiento buscado sin perder fluidez en la jugabilidad ni tasa de fotogramas (FPS).",
      "Dejar parámetros ajustables y herramientas de IA para que los diseñadores puedan crear enemigos y ajustar el balance de su comportamiento y dificultad sin cambiar código.",
      "Trabajar de cerca con diseñadores de juego, programadores, artistas y animadores para que los sistemas de IA encajen con la historia, el entorno y el estilo visual del juego.",
      "Mantenerse al día con técnicas nuevas, incluido el aprendizaje automático para áreas como las pruebas automáticas (programas que prueban el juego solos), cuando le convenga al proyecto.",
      "Identificar y corregir errores y comportamientos inesperados en los sistemas de IA, cuidando el mejor rendimiento y una experiencia fluida para el jugador.",
      "Documentar con claridad los algoritmos de IA, los árboles de decisión y las decisiones de diseño para facilitar el mantenimiento futuro y la colaboración con otros desarrolladores."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/artificial-intelligence-programmer-salary-SRCH_KO0,34.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/recruiting/ai-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Ai-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ AI Programmer Profile (en inglés: perfil del puesto de AI programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/artificial-intelligence-ai-programmer/"
      },
      {
        name: "The Total Beginner's Guide to Game AI by Ben Sizer (en inglés: guía de IA para juegos para principiantes totales)",
        url: "https://gamedev.net/tutorials/programming/artificial-intelligence/the-total-beginners-guide-to-game-ai-r4942/"
      },
      {
        name: "Introduction to A* (Pathfinding) by Red Blob Games (en inglés: introducción a A* (búsqueda de rutas))",
        url: "https://www.redblobgames.com/pathfinding/a-star/introduction.html"
      },
      {
        name: "Behavior Trees for AI: How They Work by Chris Simpson (en inglés: árboles de comportamiento para IA: cómo funcionan)",
        url: "https://www.gamedeveloper.com/programming/behavior-trees-for-ai-how-they-work"
      },
      {
        name: "Game AI Pro (free online chapters) (en inglés: capítulos gratuitos en línea)",
        url: "http://www.gameaipro.com/"
      },
      {
        name: "AI and Games YouTube Channel by Tommy Thompson (en inglés: canal de YouTube sobre IA y juegos)",
        url: "https://www.youtube.com/@AIandGames"
      },
      {
        name: "An Introduction to Utility Theory by David “Rez” Graham (en inglés: introducción a la teoría de la utilidad)",
        url: "http://www.gameaipro.com/GameAIPro/GameAIPro_Chapter09_An_Introduction_to_Utility_Theory.pdf"
      },
      {
        name: "Improving AI Decision Modeling Through Utility Theory - GDC Talk by Kevin Dill and Dave Mark (en inglés: charla de la GDC sobre modelado de decisiones de IA con teoría de la utilidad)",
        url: "https://www.gdcvault.com/play/1012410/Improving-AI-Decision-Modeling-Through"
      },
      {
        name: "Winding Road Ahead: Designing Utility AI with Curvature - GDC Talk by Mike Lewis (en inglés: charla de la GDC sobre diseño de IA de utilidad con curvatura)",
        url: "https://www.youtube.com/watch?v=TCf1GdRrerw&ab_channel=GDC"
      },
      {
        name: "Game AI: The State of the Industry (en inglés: IA en juegos: el estado de la industria)",
        url: "https://www.gamedeveloper.com/design/game-ai-the-state-of-the-industry"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "AI for Games by Ian Millington (en inglés)",
        url: "https://www.amazon.com/AI-Games-Third-Ian-Millington/dp/1138483974/"
      },
      {
        name: "Programming Game AI by Example by Mat Buckland (en inglés)",
        url: "https://www.amazon.com/Programming-Example-Wordware-Developers-Library/dp/1556220782/"
      },
      {
        name: "Game AI Pro by Steven Rabin (en inglés)",
        url: "https://www.amazon.com/Game-AI-Pro-Steven-Rabin/dp/1032477458/"
      },
      {
        name: "Artificial Intelligence and Games by Georgios N. Yannakakis and Julian Togelius (en inglés)",
        url: "https://www.amazon.com/Artificial-Intelligence-Games-Georgios-Yannakakis-ebook/dp/B079WGWJB9/"
      },
      {
        name: "Behavioral Mathematics for Game AI by Dave Mark (en inglés)",
        url: "https://www.amazon.com/Behavioral-Mathematics-Game-AI-Applied/dp/1584506849/"
      },
      {
        name: "Game AI Pro 360: Guide to Tactics and Strategy by Steve Rabin (en inglés)",
        url: "https://www.amazon.com/Game-AI-Pro-360-Strategy-ebook/dp/B07XJ88HPD/"
      }
    ],
    tools: [
      "Motores de juego",
      "C++",
      "C#",
      "Unreal Behavior Trees",
      "Unreal StateTree",
      "Unreal Environment Query System (EQS)",
      "Unity AI Navigation",
      "Recast & Detour",
      "Git",
      "Unity ML-Agents Toolkit",
      "PyTorch"
    ],
    steps: [
      {
        title: "Domina primero la programación general de juegos",
        body: "El código de IA vive dentro del código de jugabilidad (gameplay), así que maneja con soltura C++ o C#, con un motor como Unreal o Unity, y con cómo los personajes se mueven, se animan y reciben daño antes de poder hacer que se comporten bien."
      },
      {
        title: "Aprende las técnicas clásicas de IA para juegos",
        body: "Las máquinas de estados finitos, los árboles de comportamiento, la IA de utilidad y la planificación de acciones orientada a metas (GOAP) mueven a la mayoría de los enemigos y personajes no jugables contra los que has jugado. Libros como AI for Games, de Ian Millington, y la serie Game AI Pro las cubren en profundidad."
      },
      {
        title: "Domina la búsqueda de rutas y la navegación",
        body: "Implementa A* por tu cuenta en una cuadrícula y luego aprende cómo funcionan las mallas de navegación y cómo tu motor las genera y las consulta. Agrega comportamientos de steering simples (perseguir, huir, esquivar) para que los agentes se muevan entre ellos de forma creíble."
      },
      {
        title: "Crea agentes que perciben y reaccionan",
        body: "Dales a los personajes sentidos como conos de visión, oído y memoria de la última posición conocida del jugador. Detalles pequeños como estos hacen que los enemigos se sientan atentos sin volverse injustos."
      },
      {
        title: "Estudia el aprendizaje automático como un extra, no como la base",
        body: "La mayoría de la IA de los juegos publicados se crea a mano para tener control y previsibilidad. Herramientas como Unity ML-Agents Toolkit y PyTorch valen la pena para programas de prueba automática e investigación, pero trátalas como una habilidad extra sobre las técnicas clásicas."
      },
      {
        title: "Muestra una IA que se entienda y postúlate",
        body: "Crea una demo con overlays de depuración (capas visuales que muestran datos al probar: rutas, estado actual, puntuaciones) para que quienes la revisen vean cómo piensan tus agentes. Luego postúlate a puestos de programador de IA, de jugabilidad o generalista, que son puntos de entrada comunes."
      }
    ],
    skills: [
      {
        title: "Arquitecturas de toma de decisiones",
        body: "Saber cuándo una máquina de estados, un árbol de comportamiento o un sistema de utilidad es la opción correcta, y cómo mantener cada uno fácil de mantener a medida que crece."
      },
      {
        title: "Búsqueda de rutas y razonamiento espacial",
        body: "A*, mallas de navegación, elección de cobertura y de posiciones, y consultar el mundo de forma eficiente."
      },
      {
        title: "Visualización para depurar",
        body: "Dibujar rutas, rangos de los sentidos y datos de decisión dentro del juego para que tú y los diseñadores vean por qué un agente hizo algo."
      },
      {
        title: "Sistemas pensados para diseñadores",
        body: "Dejar comportamientos y valores ajustables en editores para que los diseñadores puedan crear enemigos y ajustar su balance sin cambiar código."
      },
      {
        title: "Límite de rendimiento",
        body: "Repartir el trabajo costoso, como las consultas de ruta y las revisiones de percepción, entre fotogramas para que muchos agentes puedan funcionar a la vez."
      }
    ],
    portfolio: [
      "Una demo jugable donde los enemigos o personajes no jugables patrullen, noten al jugador y reaccionen de formas distintas y claras.",
      "Tu propia implementación de A* o de navegación, con una explicación corta de las decisiones que tomaste y sus ventajas y desventajas.",
      "Al menos un árbol de comportamiento o un sistema de IA de utilidad, idealmente con una vista de editor o archivos de datos que un diseñador podría ajustar.",
      "Videos con los overlays de depuración activados, que muestren el estado y las decisiones de los agentes en tiempo real.",
      "Un texto corto sobre un error o truco de la IA que encontraste (como agentes que se quedan atascados) y cómo lo corregiste."
    ],
    faqs: [
      {
        question: "¿Qué hace un programador de IA (AI programmer) en los videojuegos?",
        answer: "Programa cómo los personajes no jugables piensan y se mueven: decidir qué hacer, encontrar rutas por el nivel, reaccionar al jugador y trabajar en grupo. En los juegos esto suele significar árboles de comportamiento, máquinas de estados, IA de utilidad y búsqueda de rutas, más que aprendizaje automático."
      },
      {
        question: "¿La IA de los juegos es lo mismo que el aprendizaje automático?",
        answer: "En su mayoría, no. La IA de los juegos es en gran parte lógica diseñada a mano para ser previsible, ajustable y divertida. El aprendizaje automático se usa en algunas áreas, como pruebas automáticas (programas que prueban el juego solos) y proyectos de investigación, pero no es el centro de la mayoría de los puestos de IA en juegos."
      },
      {
        question: "¿Qué es un árbol de comportamiento en la IA de un juego?",
        answer: "Un árbol de comportamiento es una jerarquía de tareas y condiciones que un agente evalúa para elegir su siguiente acción. Es popular porque es modular y fácil de visualizar, y motores como Unreal incluyen un editor de árboles de comportamiento integrado."
      },
      {
        question: "¿Qué debería aprender primero para ser programador de IA en juegos?",
        answer: "Empieza con un lenguaje de programación de juegos como C++ o C#, luego crea una máquina de estados finitos e implementa la búsqueda de rutas A* en una cuadrícula. Desde ahí, sigue con árboles de comportamiento, mallas de navegación e IA de utilidad."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "audio-programmer",
    name: "Audio Programmer",
    esName: "programador de audio",
    title: "Cómo ser programador de audio (audio programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de audio (audio programmer) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de audio (audio programmer) integra el sonido en el motor: reproducción, mezcla, audio espacial y los eventos que los diseñadores activan desde la jugabilidad. Mantiene el audio receptivo sin pasarse del límite de tiempo de cada fotograma.",
    responsibilities: [
      "Crear e integrar el middleware de audio (programa entre el motor y el sonido) con el motor del juego, revisando que los efectos de sonido, la música y los diálogos se reproduzcan, se activen y se manipulen sin problemas.",
      "Analizar y atender el uso de memoria, la asignación de recursos y las exigencias de procesamiento de los archivos de audio para mantener un rendimiento fluido sin sacrificar la calidad del sonido.",
      "Crear scripts (código que controla el comportamiento del juego) y herramientas para automatizar tareas, ampliar las funciones del motor y resolver retos de audio específicos dentro del juego.",
      "Implementar sistemas de paisajes sonoros dinámicos, música reactiva y efectos de audio procedurales que respondan a las acciones del jugador y a los cambios del entorno.",
      "Sincronizar los efectos de sonido y la música con las animaciones, los eventos y las acciones de jugabilidad para crear experiencias de audio inmersivas y receptivas.",
      "Identificar y resolver fallos de audio, saturación, cuellos de botella de rendimiento e inconsistencias en distintas plataformas y configuraciones de hardware.",
      "Colaborar de cerca con diseñadores de sonido y compositores para entender la visión artística, convertir los documentos de diseño en soluciones técnicas y optimizar los flujos de trabajo de audio.",
      "Usar C++ y otros lenguajes con middleware de audio como Wwise y FMOD, y con los sistemas de audio del motor del juego."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salary/Audio-Programmer-Salaries-E5245909.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/position/audio-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Audio-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ Audio Programmer Profile (en inglés: perfil del puesto de audio programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/audio/audio-programmer/"
      },
      {
        name: "Wwise 101 Certification Course by Audiokinetic (en inglés: curso de certificación Wwise 101, guía introductoria)",
        url: "https://www.audiokinetic.com/en/courses/wwise101/"
      },
      {
        name: "FMOD Scripting Examples | Programmer Sounds (en inglés: ejemplos de scripting en FMOD: sonidos programados)",
        url: "https://www.fmod.com/docs/2.03/unity/examples-programmer-sounds.html"
      },
      {
        name: "Game Audio Implementation Resources (en inglés: recursos de implementación de audio para juegos)",
        url: "https://gameaudioimplementation.com/"
      },
      {
        name: "Introduction to Digital Filters with Audio Applications by Julius O. Smith III (en inglés: introducción a los filtros digitales con aplicaciones de audio)",
        url: "https://ccrma.stanford.edu/~jos/filters/"
      },
      {
        name: "Getting Started with Audio Programming (en inglés: cómo empezar con la programación de audio)",
        url: "https://audiodev.blog/newbie-resources/"
      },
      {
        name: "Audio Programming Resources by PelleJuul (en inglés: recursos de programación de audio)",
        url: "https://github.com/PelleJuul/audio-programming-resources"
      },
      {
        name: "The Audio Programmer Community (en inglés: comunidad de programadores de audio)",
        url: "https://www.theaudioprogrammer.com/"
      },
      {
        name: "JUCE Tutorials (en inglés: tutoriales de JUCE)",
        url: "https://juce.com/learn/tutorials/"
      },
      {
        name: "How I Got Started With Audio Programming | WolfTalk #001 by Jan Wilczek (en inglés: cómo empecé con la programación de audio)",
        url: "https://thewolfsound.com/talk001/"
      }
    ],
    books: [
      {
        name: "Game Audio Programming: Principles and Practices, Volume 1 by Guy Somberg (en inglés)",
        url: "https://www.amazon.com/Game-Audio-Programming-Principles-Practices/dp/149874673X"
      },
      {
        name: "Game Audio Programming 2 by Guy Somberg (en inglés)",
        url: "https://www.amazon.com/Game-Audio-Programming-Principles-Practices-ebook/dp/B07H36LRB9/"
      },
      {
        name: "Game Audio Programming 3 by Guy Somberg (en inglés)",
        url: "https://www.amazon.com/Game-Audio-Programming-Principles-Practices/dp/0367348047"
      },
      {
        name: "Game Audio Programming 4 by Guy Somberg (en inglés)",
        url: "https://www.amazon.com/Game-Audio-Programming-Principles-Practices/dp/1032361077"
      },
      {
        name: "Designing Audio Effect Plugins in C++ by Will Pirkle (en inglés)",
        url: "https://www.amazon.com/Designing-Audio-Effect-Plugins-C/dp/1138591939"
      },
      {
        name: "The Audio Programming Book by Richard Boulanger and Victor Lazzarini (en inglés)",
        url: "https://www.amazon.com/Audio-Programming-Book-MIT-Press/dp/0262014467"
      },
      {
        name: "Game Audio Implementation by Richard Stevens and Dave Raybould (en inglés)",
        url: "https://www.amazon.com/Game-Audio-Implementation-Practical-Unreal/dp/1138777242/"
      },
      {
        name: "Principles of Game Audio and Sound Design by Jean-Luc Sinclair (en inglés)",
        url: "https://www.amazon.com/Principles-Game-Audio-Sound-Design/dp/1138738972/"
      },
      {
        name: "Beep to Boom: The Development of Advanced Runtime Sound Systems for Games and Extended Reality by Simon Goodwin (en inglés)",
        url: "https://www.amazon.com/Beep-Audio-Engineering-Society-Presents/dp/113854390X/"
      },
      {
        name: "The Computer Music Tutorial (2nd Edition) by Curtis Roads (en inglés)",
        url: "https://www.amazon.com/Computer-Music-Tutorial-second/dp/0262044919"
      },
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      }
    ],
    tools: [
      "Motores de juego",
      "C++",
      "C#",
      "Lua",
      "Wwise",
      "FMOD Studio",
      "MetaSounds (Unreal)",
      "JUCE",
      "Reaper",
      "Pure Data",
      "SuperCollider",
      "Visual Studio",
      "Git"
    ],
    steps: [
      {
        title: "Aprende C++ y cómo funciona el audio digital",
        body: "Entiende las frecuencias de muestreo, los búferes, los canales, los decibeles y por qué el audio funciona en su propio hilo con tiempos estrictos. C++ es el lenguaje principal de los motores de audio y de las integraciones con middleware."
      },
      {
        title: "Practica con middleware de audio",
        body: "Instala Wwise o FMOD Studio e intégralo en Unity o Unreal. Aprende cómo los eventos, los parámetros, los bancos y los buses conectan lo que crean los diseñadores de sonido con lo que activa el juego."
      },
      {
        title: "Estudia los fundamentos del DSP",
        body: "El DSP es el procesamiento digital de señales. Escribe filtros simples, retardos y una reverberación básica por tu cuenta. Recursos como Introduction to Digital Filters with Audio Applications, de Julius O. Smith III (enlazado abajo), explican las matemáticas detrás de los efectos que usarás todos los días."
      },
      {
        title: "Crea sistemas de audio para juegos",
        body: "Programa características como superficies para los pasos, oclusión, atenuación por distancia, límite de voces y música que cambia con la intensidad de la jugabilidad. Estos son los sistemas que los estudios realmente necesitan."
      },
      {
        title: "Trabaja con diseñadores de sonido y compositores",
        body: "Únete a una game jam (un evento para crear un juego en poco tiempo) o a un proyecto estudiantil como la persona que implementa el audio. Aprender cómo piensan los diseñadores sobre el sonido dará forma a las herramientas y sistemas que crees."
      },
      {
        title: "Comparte tu trabajo y postúlate",
        body: "Reúne versiones compiladas y jugables del juego (builds), código y videos con el sonido activado, y luego postúlate a puestos de programador de audio, programador de jugabilidad o de herramientas de audio. La comunidad The Audio Programmer (enlazada abajo) es un buen lugar para seguir aprendiendo y conocer gente."
      }
    ],
    skills: [
      {
        title: "Programación en tiempo real",
        body: "Escribir código que funciona en el hilo de audio sin asignaciones de memoria, bloqueos ni nada que pueda causar cortes."
      },
      {
        title: "Procesamiento digital de señales (DSP)",
        body: "Filtros, mezcla, remuestreo y efectos, además de matemáticas suficientes para entender cómo funcionan."
      },
      {
        title: "Integración de middleware",
        body: "Conectar Wwise o FMOD con los eventos del motor, el estado del juego y la salida de audio específica de cada plataforma."
      },
      {
        title: "Escucha crítica",
        body: "Oír clics, saturación, problemas de fase y de tiempo, y rastrearlos hasta el código que los causó."
      },
      {
        title: "Memoria y transmisión por flujo",
        body: "Manejar formatos comprimidos, transmitir archivos grandes por flujo (streaming) y mantener el audio dentro de los límites de memoria y de procesador (CPU)."
      }
    ],
    portfolio: [
      "Un juego o demo con sistemas de audio interactivo, capturado en videos con sonido claro para que quienes lo revisen puedan oír los resultados.",
      "Una integración de Wwise o FMOD que hayas creado, que muestre cómo los eventos y parámetros del juego controlan la mezcla.",
      "Un proyecto pequeño de DSP, como un complemento (plugin) hecho con JUCE o un efecto escrito desde cero, con su código fuente.",
      "Un texto sobre una característica de audio como la oclusión o la música adaptativa, que explique el enfoque y su costo.",
      "Notas sobre cualquier colaboración con diseñadores de sonido, y qué creaste para facilitar su flujo de trabajo."
    ],
    faqs: [
      {
        question: "¿Cuál es la diferencia entre un programador de audio (audio programmer) y un diseñador de sonido?",
        answer: "Un diseñador de sonido crea y edita los sonidos en sí. Un programador de audio escribe el código y los sistemas que reproducen, mezclan y cambian esos sonidos en el juego, y crea herramientas que ayudan a los diseñadores de sonido a trabajar."
      },
      {
        question: "¿Los programadores de audio necesitan saber teoría musical?",
        answer: "No es obligatorio, pero una comprensión básica ayuda al crear sistemas de música adaptativa. El conocimiento del procesamiento digital de señales y de la programación en tiempo real importa mucho más en el día a día."
      },
      {
        question: "¿Qué es el middleware de audio en los juegos?",
        answer: "El middleware de audio, como Wwise y FMOD, es un programa que se ubica entre el motor del juego y el hardware de sonido. Permite que los diseñadores de sonido creen un comportamiento de audio complejo en su propia herramienta, mientras los programadores lo activan y lo controlan desde el código del juego."
      },
      {
        question: "¿Qué lenguaje usan los programadores de audio?",
        answer: "C++ es el más común, porque los motores de audio y el middleware están escritos en él y el rendimiento es crítico. C# se usa para escribir código de audio en Unity, y algunos equipos usan Lua u otros lenguajes de scripting para la lógica de nivel más alto."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "engine-programmer",
    name: "Engine Programmer",
    esName: "programador de motor de juego",
    title: "Cómo ser programador de motor de juego (engine programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de motor de juego (engine programmer) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de motor de juego (engine programmer) crea y optimizan los sistemas centrales sobre los que trabajan los demás programadores: renderizado (dibujar la imagen en pantalla), memoria, física, animación y herramientas. Su código tiene que ser rápido, estable y fácil de usar para el resto del equipo.",
    responsibilities: [
      "Crear los bloques fundamentales del motor del juego, incluidos el renderizado, la física, el audio, la entrada, la gestión de memoria y la lectura y escritura de archivos, cuidando un funcionamiento eficiente y con buen rendimiento.",
      "Medir el rendimiento del código con el profiler (herramienta que muestra qué parte del código tarda más), identificar cuellos de botella e implementar optimizaciones para maximizar la velocidad del juego, reducir los tiempos de carga y cuidar una jugabilidad fluida en distintas plataformas y configuraciones de hardware.",
      "Crear herramientas propias y extensiones del editor para agilizar la creación de archivos del juego, el diseño de niveles, la depuración y las pruebas, para que otros desarrolladores trabajen con eficiencia dentro del motor.",
      "Cuidar la calidad del código, corregir errores, atender problemas de compatibilidad e incorporar características y tecnologías nuevas para mantener el motor actualizado y alineado con las necesidades cambiantes del desarrollo de juegos.",
      "Probar a fondo los componentes y funciones nuevos del motor, recoger comentarios de los desarrolladores e iterar los diseños para crear un motor estable que otros desarrolladores puedan usar de verdad.",
      "Participar en las discusiones y decisiones sobre la estructura general, la modularidad y la capacidad de ampliación del motor, cuidando su viabilidad a largo plazo y su adaptabilidad a proyectos futuros.",
      "Seguir los estándares de código, crear documentación clara y concisa, y promover la reutilización del código para facilitar el desarrollo futuro del motor y la colaboración entre los miembros del equipo."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/engine-programmer-salary-SRCH_KO0,17.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/position/game-engine-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Game-Engine-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ Engine Programmer Profile (en inglés: perfil del puesto de engine programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/engine-programmer/"
      },
      {
        name: "Game Engine YouTube Series by The Cherno (en inglés: serie de YouTube sobre motores de juego)",
        url: "https://www.youtube.com/playlist?list=PLlrATfBNZ98dC-V-N3m0Go4deliWHPFwT"
      },
      {
        name: "Handmade Hero by Casey Muratori (en inglés: proyecto de motor hecho a mano, en vivo)",
        url: "https://handmadehero.org/"
      },
      {
        name: "Game Programming Patterns (free online edition) by Robert Nystrom (en inglés: edición gratuita en línea del libro de patrones)",
        url: "https://gameprogrammingpatterns.com/"
      },
      {
        name: "Game Engine Programming 001 YouTube Series by Game Engine Series (en inglés: serie de YouTube de programación de motores de juego)",
        url: "https://www.youtube.com/watch?v=hRL56gXqj-4&ab_channel=GameEngineSeries"
      },
      {
        name: "How to Make Your Own C++ Game Engine (en inglés: cómo hacer tu propio motor de juego en C++)",
        url: "https://www.gamedeveloper.com/game-platforms/how-to-make-your-own-c-game-engine"
      },
      {
        name: "How to become a game engine developer by Harold Serrano (en inglés: cómo ser desarrollador de motores de juego)",
        url: "https://www.haroldserrano.com/blog/how-to-become-a-game-engine-developer"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "Game Engine Architecture by Jason Gregory (en inglés)",
        url: "https://www.amazon.com/Engine-Architecture-Third-Jason-Gregory/dp/1138035459/"
      },
      {
        name: "Foundations of Game Engine Development by Eric Lengyel (en inglés)",
        url: "https://www.amazon.com/dp/B087C1X587"
      },
      {
        name: "Game Engine Black Book Wolfenstein 3D by Fabien Sanglard (en inglés)",
        url: "https://www.amazon.com/Game-Engine-Black-Book-Wolfenstein/dp/1070515841/"
      },
      {
        name: "Game Engine Black Book: DOOM by Fabien Sanglard (en inglés)",
        url: "https://www.amazon.com/Game-Engine-Black-Book-DOOM/dp/B0BMSP3GSS/"
      },
      {
        name: "Unreal Engine 5 Game Development with C++ Scripting by George Li (en inglés)",
        url: "https://www.amazon.com/Unreal-Engine-Game-Development-Scripting/dp/1804613932"
      },
      {
        name: "Beginning C++ Game Programming: Learn to program with C++ by building fun games by John Horton (en inglés)",
        url: "https://www.amazon.com/Beginning-Game-Programming-program-building/dp/1838648577/"
      }
    ],
    tools: [
      "Motores de juego",
      "C++",
      "C#",
      "Visual Studio",
      "Git",
      "Perforce",
      "CMake",
      "Perf",
      "Valgrind",
      "PIX",
      "RenderDoc",
      "Intel VTune Profiler",
      "NVIDIA Nsight Graphics",
      "AMD Radeon GPU Profiler",
      "Tracy Profiler",
      "Python",
      "Lua"
    ],
    steps: [
      {
        title: "Profundiza en C++",
        body: "El trabajo de motor es en su mayoría C++. Aprende cómo se organiza la memoria, cómo funcionan los punteros y la propiedad de los datos, las plantillas (templates), la semántica de movimiento y qué hace el compilador con tu código."
      },
      {
        title: "Aprende cómo las computadoras ejecutan el código de verdad",
        body: "Estudia las memorias caché del procesador (CPU), los hilos, la sincronización y el diseño orientado a datos. El rendimiento del motor suele depender más de cómo los datos se mueven por la memoria que de algoritmos ingeniosos."
      },
      {
        title: "Crea un motor pequeño propio",
        body: "Escribe un motor simple con un bucle de juego, ventana, entrada, renderizador, carga de archivos y una escena básica. Te toparás con los mismos problemas que resuelven los motores reales, y los entenderás mucho mejor."
      },
      {
        title: "Lee y modifica un motor real",
        body: "El código fuente de Unreal Engine está disponible en GitHub después de vincular tu cuenta de Epic, y Godot es totalmente de código abierto. Sigue cómo se construye un fotograma, corrige un error o agrega una característica pequeña."
      },
      {
        title: "Aprende a medir el rendimiento y optimizar",
        body: "Usa el profiler de herramientas como Tracy, Intel VTune, Perf o Visual Studio para medir antes de cambiar algo. Muestra resultados medidos de antes y después en tus proyectos."
      },
      {
        title: "Postúlate a puestos de motor, herramientas o generalista",
        body: "Los equipos de motor suelen contratar para puestos junior (iniciales) a quienes tienen buen C++ y conocimiento de sistemas. Los puestos de herramientas y generalista también pueden ser un camino hacia un equipo de motor más adelante."
      }
    ],
    skills: [
      {
        title: "C++ avanzado",
        body: "Escribir código rápido y seguro, y entender el costo de cada abstracción que usas."
      },
      {
        title: "Gestión de memoria",
        body: "Asignadores propios, tiempos de vida de los objetos, y evitar la fragmentación y las fugas de memoria en juegos que funcionan mucho tiempo."
      },
      {
        title: "Multihilo",
        body: "Sistemas de trabajos, grafos de tareas, y evitar condiciones de carrera y bloqueos mutuos (deadlocks)."
      },
      {
        title: "Arquitectura y diseño de API",
        body: "Una API es la interfaz con la que otros programas se comunican con tu sistema. Se trata de crear sistemas que otros programadores puedan ampliar y usar bien sin leer cada línea."
      },
      {
        title: "Desarrollo multiplataforma",
        body: "Manejar las diferencias entre computadora, consolas y móvil en versiones compiladas, sistemas de archivos y hardware."
      }
    ],
    portfolio: [
      "Un motor personal o un subsistema de motor en GitHub, con un README claro e instrucciones de compilación usando CMake.",
      "Capturas del profiler y mediciones de rendimiento que muestren una optimización que hiciste y cuánto ayudó.",
      "Un sistema concreto escrito desde cero, como un asignador de memoria, un sistema de trabajos o un flujo que lleva el contenido al juego (pipeline de archivos).",
      "Contribuciones o parches a un motor de código abierto como Godot, si los tienes.",
      "Textos técnicos cortos que expliquen tus decisiones de diseño y qué cambiarías la próxima vez."
    ],
    faqs: [
      {
        question: "¿Qué hace un programador de motor de juego (engine programmer) en los videojuegos?",
        answer: "Crea y mantiene la tecnología central sobre la que funciona un juego, como la gestión de memoria, los hilos, la lectura y escritura de archivos, el soporte de plataformas y las bases del renderizado, la física y el audio. Sus usuarios son en su mayoría otros desarrolladores del equipo."
      },
      {
        question: "¿Debería crear mi propio motor de juego para aprender?",
        answer: "Sí, si tu meta es la programación de motores. Un motor pequeño te enseña cómo encajan las piezas. Mantenlo enfocado y termina características en vez de tratar de competir con los motores comerciales."
      },
      {
        question: "¿La programación de motores es más difícil que la de jugabilidad?",
        answer: "Es distinta. El trabajo de motor exige un conocimiento más profundo de C++, del hardware y del rendimiento, mientras que el trabajo de jugabilidad exige más colaboración con diseñadores e iteración rápida. Muchos programadores de motor empezaron en puestos de jugabilidad o generalistas."
      },
      {
        question: "¿Necesitas un título en ciencias de la computación para ser programador de motor?",
        answer: "Un título es común en este puesto por el enfoque en sistemas, algoritmos y arquitectura, pero no es estrictamente obligatorio. Proyectos sólidos en C++ que muestren comprensión de bajo nivel pueden tener el mismo peso."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "gameplay-programmer",
    name: "Gameplay Programmer",
    esName: "programador de jugabilidad",
    title: "Cómo ser programador de jugabilidad (gameplay programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de jugabilidad (gameplay programmer) en videojuegos: lenguajes y motores que aprender, habilidades, ruta paso a paso y qué mostrar en tu portafolio.",
    about: "Un programador de jugabilidad (gameplay programmer; gameplay es lo que el jugador hace y siente al jugar) convierte los conceptos de diseño del juego en el código que hace que los personajes se muevan, los objetos reaccionen y los jugadores se involucren. Su trabajo toca cada faceta de la experiencia central del juego, desde las mecánicas de combate y la IA enemiga (IA es inteligencia artificial) hasta las interacciones de los niveles y la gestión de recursos. En el fondo, es un puesto de resolver problemas. Combinan habilidades sólidas de programación con una comprensión profunda de las mecánicas y la física del juego. Colaboran de cerca con los diseñadores de juego para que las características funcionen como se pensaron, optimizan el rendimiento para una jugabilidad fluida y depuran cualquier problema que surja. Su capacidad de dar vida a los conceptos del juego con código eficiente y creativo es esencial para crear una experiencia verdaderamente agradable y atrapante para los jugadores.",
    responsibilities: [
      "Convertir los documentos y conceptos de diseño del juego en código, creando los sistemas fundamentales que gobiernan el movimiento del jugador, las interacciones, el combate y la progresión.",
      "Analizar y resolver cuellos de botella de rendimiento, e implementar optimizaciones para mantener una tasa de fotogramas (FPS) fluida y buena respuesta en distintas plataformas.",
      "Conectar distintas características del juego como la física, la animación, el audio y el renderizado, cuidando una interacción fluida y una experiencia de jugabilidad cohesionada.",
      "Implementar sistemas para ajustar el balance de las habilidades de los personajes, la dificultad de los enemigos, la gestión de recursos y las curvas de progresión, para crear un reto justo y atrapante para los jugadores.",
      "Identificar y corregir errores, fallos y comportamientos no deseados en las mecánicas de jugabilidad, cuidando una experiencia pulida y satisfactoria para el jugador.",
      "Desarrollar prototipos rápidos e iterar las mecánicas con pruebas para refinar los elementos de jugabilidad y cuidar su funcionamiento antes de integrarlos al juego principal.",
      "Trabajar de cerca con diseñadores de juego, artistas, animadores y programadores para que la jugabilidad se alinee con la visión general y encaje con los demás elementos del juego.",
      "Documentar con claridad tu código, los algoritmos de jugabilidad y las decisiones de diseño para facilitar el mantenimiento futuro y la colaboración con otros desarrolladores."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/gameplay-programmer-salary-SRCH_KO0,19.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/hiring/gameplay-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Gameplay-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ Gameplay Programmer Profile (en inglés: perfil del puesto de gameplay programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/gameplay-programmer/"
      },
      {
        name: "Game Programming Patterns (free online edition) by Robert Nystrom (en inglés: edición gratuita en línea del libro de patrones)",
        url: "https://gameprogrammingpatterns.com/"
      },
      {
        name: "Junior Programmer Pathway by Unity Learn (en inglés: ruta de programador junior, inicial, de Unity Learn)",
        url: "https://learn.unity.com/pathway/junior-programmer"
      },
      {
        name: "CS50's Introduction to Game Development by Harvard (en inglés: introducción al desarrollo de juegos de Harvard)",
        url: "https://cs50.harvard.edu/games/"
      },
      {
        name: "Math for Game Devs YouTube Series by Freya Holmér (en inglés: serie de YouTube de matemáticas para desarrolladores de juegos)",
        url: "https://www.youtube.com/playlist?list=PLImQaTpSAdsD88wprTConznD1OY1EfK_V"
      },
      {
        name: "2 months of Gameplay Programming by @Randy (en inglés: dos meses de programación de jugabilidad)",
        url: "https://www.youtube.com/watch?v=0_2NtACW8XI&ab_channel=Randy"
      },
      {
        name: "Gameplay Programming is More Than Just Writing Code (en inglés: la programación de jugabilidad es más que escribir código)",
        url: "https://www.dsdambuster.com/blog/gameplay-programming-is-more-than-just-writing-code-part-one"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "Game Engine Architecture by Jason Gregory (en inglés)",
        url: "https://www.amazon.com/Engine-Architecture-Third-Jason-Gregory/dp/1138035459/"
      },
      {
        name: "Game Design Workshop: A Playcentric Approach to Creating Innovative Games by Tracy Fullerton (en inglés)",
        url: "https://www.amazon.com/dp/1032607009"
      },
      {
        name: "Game Programming Algorithms and Techniques: A Platform-Agnostic Approach by Sanjay Madhav (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Algorithms-Techniques-Platform-Agnostic-ebook/dp/B00HCHUU90/"
      }
    ],
    tools: [
      "Motores de juego",
      "C#",
      "C++",
      "Blueprints (Unreal)",
      "GDScript (Godot)",
      "Visual Studio",
      "JetBrains Rider",
      "Git",
      "Perforce",
      "Unity Profiler",
      "Unreal Insights"
    ],
    steps: [
      {
        title: "Aprende un lenguaje de programación usado en juegos",
        body: "C# (Unity) y C++ (Unreal y muchos motores propios de los estudios) son los más comunes. GDScript (Godot) también es genial para aprender. Enfócate en los conceptos centrales de programación que se transfieren entre lenguajes."
      },
      {
        title: "Aprende un motor de juego a fondo",
        body: "Elige un motor y aprende su arquitectura: escenas o niveles, componentes, entrada, física, animación e interfaz de usuario (UI)."
      },
      {
        title: "Recrea mecánicas de juegos que conoces",
        body: "Reconstruir cosas como el salto de un juego de plataformas (platformer), una cámara que fija el objetivo o un inventario te enseña cómo se estructuran y ajustan las características reales."
      },
      {
        title: "Aprende las matemáticas y los patrones detrás de la jugabilidad",
        body: "Los vectores, el álgebra lineal básica, las máquinas de estados y los patrones de diseño comunes aparecen en casi todos los sistemas de jugabilidad."
      },
      {
        title: "Publica juegos pequeños y colabora",
        body: "Las game jams (eventos para crear un juego en poco tiempo) y los proyectos pequeños en equipo te enseñan a trabajar con los pedidos de los diseñadores, el control de versiones y los plazos."
      },
      {
        title: "Muestra tu código y postúlate",
        body: "Comparte código ordenado y legible en GitHub junto a versiones compiladas y jugables del juego (builds), y luego postúlate a puestos junior (iniciales) de programador de jugabilidad o generalista."
      }
    ],
    skills: [
      {
        title: "Fundamentos de programación",
        body: "Estructuras de datos, depuración y escribir código que otras personas puedan leer y cambiar."
      },
      {
        title: "Sensación de juego (game feel)",
        body: "Ajustar el movimiento, la respuesta a la entrada y la retroalimentación para que las mecánicas se sientan bien al jugar."
      },
      {
        title: "Matemáticas para juegos",
        body: "Vectores, transformaciones y física básica para el movimiento, las cámaras y las colisiones."
      },
      {
        title: "Trabajo con diseñadores",
        body: "Crear sistemas con valores ajustables para que los diseñadores puedan iterar sin cambios de código."
      },
      {
        title: "Rendimiento y medición",
        body: "Encontrar y corregir código lento usando el profiler del motor (herramienta que muestra qué parte del código tarda más)."
      }
    ],
    portfolio: [
      "Versiones compiladas y jugables (builds), idealmente en el navegador, de juegos o mecánicas que programaste.",
      "Enlaces a código fuente ordenado y documentado en GitHub de al menos un proyecto.",
      "Textos cortos que expliquen un problema técnico que resolviste y cómo.",
      "Videos que muestren las mecánicas en acción para una revisión rápida.",
      "Notas claras sobre qué hiciste tú en cualquier proyecto en equipo."
    ],
    faqs: [
      {
        question: "¿Qué lenguaje de programación debería aprender un programador de jugabilidad (gameplay programmer)?",
        answer: "C++ y C# son los más usados. C++ es el estándar en Unreal Engine y en muchos estudios AAA (los de mayor presupuesto), mientras que C# se usa en Unity. Aprender bien uno hace mucho más fácil aprender el otro."
      },
      {
        question: "¿Necesitas un título en ciencias de la computación para ser programador de jugabilidad?",
        answer: "Un título ayuda, sobre todo en estudios más grandes, pero no es estrictamente obligatorio. Un portafolio de proyectos jugables y código legible puede demostrar las mismas habilidades."
      },
      {
        question: "¿Cuál es la diferencia entre un programador de jugabilidad (gameplay programmer) y un programador de motor (engine programmer)?",
        answer: "Los programadores de jugabilidad crean las características con las que interactúan los jugadores, como el movimiento, el combate y las habilidades. Los programadores de motor crean la tecnología de base, como el renderizado, la memoria y las herramientas, sobre la que funciona el código de jugabilidad."
      },
      {
        question: "¿Cuántas matemáticas necesitan los programadores de jugabilidad?",
        answer: "Sobre todo matemáticas prácticas: vectores, ángulos, interpolación y algo de física básica. No necesitas matemáticas avanzadas para la mayoría del trabajo de jugabilidad, pero manejar los vectores con soltura es esencial."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "generalist-programmer",
    name: "Generalist Programmer",
    esName: "programador generalista",
    title: "Cómo ser programador generalista (generalist programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador generalista (generalist programmer) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador generalista (generalist programmer) trabaja en jugabilidad, herramientas y sistemas, donde a un equipo le falte gente. Se mueve entre jugabilidad, interfaz de usuario (UI), corrección de errores, herramientas y a veces IA (inteligencia artificial) o red, según lo que el equipo necesite esa semana. Los estudios pequeños se apoyan mucho en ellos; los equipos más grandes los usan para llenar los huecos entre especialistas.",
    responsibilities: [
      "Asumir una amplia variedad de tareas de programación en distintos sistemas del juego, incluidos jugabilidad, IA, interfaz de usuario, herramientas y características del motor, según lo pidan las exigencias del proyecto.",
      "Escribir código para mecánicas fundamentales del juego, movimiento de personajes, interacciones físicas, elementos de la interfaz de usuario y herramientas que apoyen los flujos de trabajo de desarrollo.",
      "Identificar y corregir errores, fallos y problemas de rendimiento en distintos sistemas del juego, cuidando una experiencia fluida y agradable para el jugador.",
      "Trabajar de cerca con diseñadores de juego, artistas, animadores y otros programadores para que el código se alinee con la visión general del juego y funcione dentro del motor.",
      "Analizar el código en busca de cuellos de botella e implementar optimizaciones para mantener una tasa de fotogramas (FPS) fluida, reducir los tiempos de carga y gestionar el uso de memoria con eficiencia.",
      "Estar dispuesto a entrar en distintas áreas del desarrollo de juegos según se necesite, mostrando flexibilidad y capacidad de resolver problemas en varios dominios de programación.",
      "Conectar distintas características del juego como jugabilidad, renderizado, audio y red, cuidando una interacción fluida y un buen intercambio de datos.",
      "Seguir los estándares de código, escribir código claro y bien comentado, y documentar las decisiones de diseño para facilitar el mantenimiento futuro y la colaboración entre los miembros del equipo."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/game-programmer-salary-SRCH_KO0,15.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/recruiting/game-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/GAME-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ Generalist Programmer Profile (en inglés: perfil del puesto de generalist programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/generalist-programmer/"
      },
      {
        name: "Game Programming Patterns (free online edition) by Robert Nystrom (en inglés: edición gratuita en línea del libro de patrones)",
        url: "https://gameprogrammingpatterns.com/"
      },
      {
        name: "CS50's Introduction to Game Development by Harvard (en inglés: introducción al desarrollo de juegos de Harvard)",
        url: "https://cs50.harvard.edu/games/"
      },
      {
        name: "Study Path for a Game Programmer by miloyip (en inglés: ruta de estudio para un programador de juegos)",
        url: "https://github.com/miloyip/game-programmer"
      },
      {
        name: "Game Code School (en inglés: escuela de código para juegos)",
        url: "https://gamecodeschool.com/"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "Game Engine Architecture by Jason Gregory (en inglés)",
        url: "https://www.amazon.com/Engine-Architecture-Third-Jason-Gregory/dp/1138035459/"
      },
      {
        name: "Game Design Workshop: A Playcentric Approach to Creating Innovative Games by Tracy Fullerton (en inglés)",
        url: "https://www.amazon.com/dp/1032607009"
      },
      {
        name: "Invent Your Own Computer Games with Python by Al Sweigart (en inglés)",
        url: "https://www.amazon.com/Invent-Your-Computer-Games-Python/dp/1593277954/"
      },
      {
        name: "The Pragmatic Programmer by David Thomas and Andrew Hunt (en inglés)",
        url: "https://www.amazon.com/Pragmatic-Programmer-Anniversary-Journey-Mastery/dp/B0833FBNHV/"
      },
      {
        name: "Game Programming Algorithms and Techniques: A Platform-Agnostic Approach by Sanjay Madhav (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Algorithms-Techniques-Platform-Agnostic-ebook/dp/B00HCHUU90/"
      },
      {
        name: "Game Programming with Unity and C#: A Complete Beginner’s Guide by Casey Hardman (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Unity-Complete-Beginners/dp/1484256557/"
      },
      {
        name: "Programming Game AI by Example by Mat Buckland (en inglés)",
        url: "https://www.amazon.com/Programming-Example-Wordware-Developers-Library/dp/1556220782/"
      },
      {
        name: "Multiplayer Game Programming: Architecting Networked Games by Josh Glazer and Sanjay Madhav (en inglés)",
        url: "https://www.amazon.com/Multiplayer-Game-Programming-Architecting-Networked-ebook/dp/B0189RXWJQ/"
      }
    ],
    tools: [
      "Motores de juego",
      "C#",
      "C++",
      "Python",
      "Git",
      "Perforce",
      "Unity Version Control",
      "Depurador de Visual Studio",
      "GDB",
      "Valgrind",
      "Intel VTune Profiler",
      "PVS-Studio",
      "Unity Profiler",
      "Unreal Insights",
      "RenderDoc",
      "PIX",
      "glm",
      "Jira"
    ],
    steps: [
      {
        title: "Crea una base sólida de programación",
        body: "Aprende estructuras de datos, algoritmos, depuración y diseño orientado a objetos y basado en componentes. Todo esto se transfiere a cada parte de un juego, que es justo lo que necesita un generalista."
      },
      {
        title: "Sé productivo en un motor y su lenguaje",
        body: "Elige Unity con C# o Unreal con C++ y apréndelo lo bastante bien como para crear un juego completo solo, desde la entrada hasta los menús y los archivos de guardado."
      },
      {
        title: "Toca cada sistema al menos una vez",
        body: "A lo largo de unos proyectos, crea algo de jugabilidad, IA simple, interfaz de usuario, una herramienta básica, conexiones de audio y un poco de trabajo con shaders (programas que calculan cómo se dibuja cada parte de la imagen). Todavía no necesitas ser experto en ninguno."
      },
      {
        title: "Aprende control de versiones y flujos de trabajo en equipo",
        body: "Maneja con soltura Git y lo básico de Perforce, las revisiones de código y los registros de errores. Los generalistas suelen moverse entre equipos, así que trabajar de forma ordenada con otros es esencial."
      },
      {
        title: "Termina y publica juegos completos",
        body: "Los juegos pequeños terminados prueban que puedes con las muchas tareas poco glamorosas que aparecen cerca del final: errores, problemas con la versión compilada (build), rendimiento y particularidades de cada plataforma."
      },
      {
        title: "Postúlate ampliamente, sobre todo a estudios pequeños",
        body: "Los estudios indie (independientes) y medianos suelen necesitar programadores que puedan cubrir muchas áreas. Muchas personas se especializan después, cuando descubren qué disfrutan más."
      }
    ],
    skills: [
      {
        title: "Adaptabilidad",
        body: "Aprender un sistema o una base de código desconocida rápido y ser útil en ella en cuestión de días."
      },
      {
        title: "Depuración entre sistemas",
        body: "Rastrear problemas que abarcan jugabilidad, renderizado, audio y datos usando depuradores y profilers."
      },
      {
        title: "Resolución pragmática de problemas",
        body: "Elegir una corrección simple y confiable que encaje en el cronograma por encima de una ideal que no encaja."
      },
      {
        title: "Comunicación clara",
        body: "Explicar las decisiones técnicas y sus ventajas y desventajas a diseñadores, artistas y productores en lenguaje sencillo."
      },
      {
        title: "Calidad del código",
        body: "Escribir código legible y bien documentado que la siguiente persona pueda cambiar sin riesgo."
      }
    ],
    portfolio: [
      "Dos o tres juegos completos y jugables que hayas programado en su mayoría o por completo.",
      "Un desglose de los distintos sistemas de cada proyecto y cuáles creaste tú.",
      "Código fuente en GitHub que muestre una estructura ordenada en varias áreas, no solo un script (un archivo de código que controla el comportamiento del juego).",
      "Al menos un ejemplo de algo fuera de la jugabilidad, como una herramienta pequeña del editor, un shader o un sistema de guardado.",
      "Una historia corta de un error complicado que rastreaste y cómo encontraste la causa."
    ],
    faqs: [
      {
        question: "¿Qué es un programador generalista (generalist programmer) en el desarrollo de juegos?",
        answer: "Un programador generalista trabaja en muchas partes de un juego, incluidos jugabilidad, interfaz de usuario, herramientas, IA y rendimiento, según lo que necesite el proyecto. Son especialmente comunes en equipos pequeños y medianos."
      },
      {
        question: "¿Es mejor ser programador generalista o especialista?",
        answer: "Ambos son valiosos. Los generalistas son útiles en equipos pequeños y al inicio de una carrera, mientras que los especialistas hacen falta para problemas profundos en equipos más grandes. Muchos programadores empiezan como generalistas y se especializan con el tiempo."
      },
      {
        question: "¿Programador generalista (generalist programmer) es un buen primer trabajo en juegos?",
        answer: "Sí. Te expone a muchos sistemas, lo que te ayuda a descubrir qué disfrutas y crea una base amplia de experiencia que facilita especializarte después."
      },
      {
        question: "¿Cuál es la diferencia entre un programador generalista (generalist programmer) y un programador de jugabilidad (gameplay programmer)?",
        answer: "Un programador de jugabilidad se enfoca en las características con las que los jugadores interactúan directamente. Un generalista también cubre jugabilidad, pero además asume interfaz de usuario, herramientas, correcciones del motor, optimización y cualquier otra cosa que el equipo necesite."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "graphics-programmer",
    name: "Graphics Programmer",
    esName: "programador de gráficos",
    title: "Cómo ser programador de gráficos (graphics programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de gráficos (graphics programmer) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de gráficos (graphics programmer) escribe el código de renderizado (el que dibuja la imagen en pantalla) que decide cómo se ve y cómo rinde un juego. Es programación con matemáticas, no un rol de arte: trabaja con iluminación, sombras, texturas y efectos especiales desde el código, para que el juego se vea tan bien como sea posible sin sacrificar el rendimiento. Para lograrlo necesita entender tanto el arte como la tecnología, pensar con creatividad para inventar efectos visuales nuevos y programar con eficiencia para que esos efectos funcionen sin problemas en una variedad de dispositivos.",
    responsibilities: [
      "Crear programas de renderizado en tiempo real para distintos efectos como iluminación, materiales y posprocesamiento, revisando el rendimiento y la calidad visual.",
      "Conectar estructuras de datos, API de renderizado (interfaces con las que el código se comunica con la tarjeta gráfica) y shaders (programas que calculan cómo se dibuja cada parte de la imagen) para dar vida al apartado visual del juego, atendiendo los retos y límites técnicos.",
      "Analizar y resolver cuellos de botella de renderizado, implementar técnicas que mejoren el rendimiento y cuidar una tasa de fotogramas (FPS) fluida en las plataformas objetivo.",
      "Desarrollar shaders y herramientas propias para texturas procedurales, sistemas de partículas y otros efectos visuales dinámicos, aportando al estilo artístico del juego.",
      "Entender la visión artística y convertirla en soluciones técnicamente viables, comunicando los límites y proponiendo enfoques alternativos.",
      "Aprender e implementar de forma continua API de gráficos, técnicas de renderizado y estrategias de optimización nuevas para mejorar la calidad visual y el rendimiento.",
      "Investigar y resolver fallos visuales, errores de renderizado e inconsistencias de rendimiento en distintas configuraciones de hardware y software.",
      "Participar en mejorar o ampliar las capacidades de renderizado del motor del juego, posiblemente trabajando en los sistemas y herramientas centrales de gráficos.",
      "Usar el profiler (herramienta que muestra qué parte del código tarda más) para identificar cuellos de botella de rendimiento, analizar el desglose del tiempo por fotograma y optimizar el código de renderizado para que sea eficiente."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/graphics-programmer-salary-SRCH_KO0,19.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/position/graphics-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Graphics-Programmer-Salary#intsrc=fe.candidate_header_desktop_logged_out"
      }
    ],
    resources: [
      {
        name: "Graphics Developer Roadmap by Pro.Graphon Community (en inglés: ruta de aprendizaje para desarrollador de gráficos)",
        url: "https://github.com/prographon/graphics-developer-roadmap"
      },
      {
        name: "How do I become a graphics programmer? - A small guide from the AMD Game Engineering team (en inglés: cómo ser programador de gráficos, guía del equipo de AMD)",
        url: "https://gpuopen.com/learn/how_do_you_become_a_graphics_programmer/"
      },
      {
        name: "Graphics Resources by mattdesl (en inglés: recursos de gráficos)",
        url: "https://github.com/mattdesl/graphics-resources?tab=readme-ov-file#readme"
      },
      {
        name: "Graphics Programming community (en inglés: comunidad de programación de gráficos)",
        url: "https://graphics-programming.org/"
      },
      {
        name: "ScreenSkills Graphics Programmer Profile (en inglés: perfil del puesto de graphics programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/technical-art/graphics-programmer/"
      },
      {
        name: "Computer Graphics Resources by Sundaram Ramaswamy (en inglés: recursos de gráficos por computadora)",
        url: "https://legends2k.github.io/note/cg_resources/"
      },
      {
        name: "Learn OpenGL (en inglés: aprende OpenGL)",
        url: "https://learnopengl.com/"
      },
      {
        name: "Vulkan Tutorial by Alexander Overvoorde (en inglés: tutorial de Vulkan)",
        url: "https://vulkan-tutorial.com/"
      },
      {
        name: "Computer Graphics from Scratch by Gabriel Gambetta (en inglés: gráficos por computadora desde cero)",
        url: "https://gabrielgambetta.com/computer-graphics-from-scratch/"
      },
      {
        name: "Real-Time Rendering Resources (en inglés: recursos de renderizado en tiempo real)",
        url: "https://www.realtimerendering.com/"
      },
      {
        name: "How to become a Graphics Programmer in the games industry (en inglés: cómo ser programador de gráficos en la industria de los juegos)",
        url: "https://www.gamedeveloper.com/programming/how-to-become-a-graphics-programmer-in-the-games-industry"
      },
      {
        name: "Where Do I Start? A Very Gentle Introduction to Computer Graphics Programming (en inglés: introducción muy suave a la programación de gráficos por computadora)",
        url: "https://www.scratchapixel.com/lessons/3d-basic-rendering/get-started/gentle-introduction-to-computer-graphics-programming.html"
      },
      {
        name: "Finding Your Home in Game Graphics Programming by Alex Tardiff (en inglés: encontrar tu lugar en la programación de gráficos para juegos)",
        url: "https://alextardif.com/LearningGraphics.html"
      }
    ],
    books: [
      {
        name: "Real-Time Rendering 4th Edition by Tomas Akenine-Möller, Eric Haines, Naty Hoffman (en inglés)",
        url: "https://www.amazon.com/Real-Time-Rendering-Fourth-Tomas-Akenine-M%C3%B6ller/dp/1138627003"
      },
      {
        name: "Physically Based Rendering: From Theory to Implementation (4th Edition, also free online) by Matt Pharr, Wenzel Jakob and Greg Humphreys (en inglés)",
        url: "https://www.amazon.com/Physically-Based-Rendering-fourth-Implementation/dp/0262048027"
      },
      {
        name: "Mathematics for 3D Game Programming and Computer Graphics by Eric Lengyel (en inglés)",
        url: "https://www.amazon.com/Mathematics-Programming-Computer-Graphics-Third/dp/1435458869"
      },
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "GPU Gems: Programming Techniques, Tips and Tricks for Real-Time Graphics by NVIDIA (en inglés)",
        url: "https://www.amazon.com/GPU-Gems-Programming-Techniques-Real-Time/dp/0321228324"
      },
      {
        name: "Foundations of Game Engine Development by Eric Lengyel (en inglés)",
        url: "https://www.amazon.com/dp/B087C1X587"
      },
      {
        name: "Ray Tracing in One Weekend Book Series (en inglés)",
        url: "https://raytracing.github.io/"
      }
    ],
    tools: [
      "Motores de juego",
      "Visual Studio",
      "Git",
      "CMake",
      "Python",
      "Nsight Graphics",
      "RenderDoc",
      "PIX",
      "GPUOpen Radeon Developer Tool Suite",
      "NVIDIA Nsight Systems",
      "Intel VTune Profiler",
      "Vulkan SDK",
      "DirectX 12",
      "Shadertoy"
    ],
    steps: [
      {
        title: "Aprende las matemáticas detrás de los gráficos 3D",
        body: "Maneja con soltura vectores, matrices, transformaciones, espacios de coordenadas y trigonometría básica. Cada técnica de renderizado se apoya en esto."
      },
      {
        title: "Renderiza tu primer triángulo con una API de gráficos",
        body: "Empieza con OpenGL usando Learn OpenGL (enlazado abajo) para entender el pipeline de renderizado (la secuencia de pasos que convierte los datos en imagen), los búferes y los shaders. Después, pasa a DirectX 12 o Vulkan para aprender cómo funcionan las API explícitas modernas."
      },
      {
        title: "Escribe un trazador de rayos",
        body: "Seguir Ray Tracing in One Weekend (enlazado abajo) enseña la luz, los materiales y el muestreo en un entorno simple, y hace más fáciles de entender los conceptos de rasterización (convertir formas 3D en píxeles)."
      },
      {
        title: "Aprende programación de shaders",
        body: "Escribe shaders de vértice, de píxel y de cómputo en HLSL o GLSL. Implementa por tu cuenta iluminación, mapas de normales, sombras y algunos efectos de posprocesamiento."
      },
      {
        title: "Mide el rendimiento en la GPU",
        body: "Captura fotogramas con RenderDoc, PIX o Nsight Graphics, profilers de GPU (el procesador gráfico). Aprende a leer cuánto cuesta cada draw call (orden de dibujo que se envía a la GPU) y por qué un fotograma es lento."
      },
      {
        title: "Crea un renderizador y postúlate",
        body: "Combina lo aprendido en un renderizador pequeño con una lista clara de características, y luego postúlate a puestos de programador de gráficos, de renderizado o de motor. Los puestos de artista técnico también pueden ser un punto de entrada afín."
      }
    ],
    skills: [
      {
        title: "Álgebra lineal",
        body: "Transformaciones, proyecciones y moverte con soltura entre el espacio del objeto, el del mundo, el de la vista y el de recorte."
      },
      {
        title: "Lenguajes de shaders",
        body: "HLSL y GLSL (lenguajes de shaders), además de cómo los shaders se compilan y se ejecutan en la GPU."
      },
      {
        title: "API de gráficos",
        body: "DirectX, Vulkan, OpenGL o Metal, y los conceptos que comparten, como búferes, pipeline de renderizado y sincronización."
      },
      {
        title: "Rendimiento en la GPU",
        body: "Entender el ancho de banda, el overdraw (dibujar píxeles que luego quedan tapados por otros), la ocupación y cómo leer las capturas del profiler de GPU."
      },
      {
        title: "Trabajo con artistas",
        body: "Convertir una dirección de arte en técnicas que se vean bien y encajen en el límite de tiempo por fotograma."
      }
    ],
    portfolio: [
      "Un renderizador o una demo de renderizado con código fuente, creada sobre DirectX, Vulkan u OpenGL y no solo con las herramientas integradas de un motor.",
      "Técnicas concretas que implementaste, como mapas de sombras, sombreado basado en física o iluminación diferida, cada una con capturas de pantalla.",
      "Capturas de fotogramas o tiempos de GPU que muestren el costo de una técnica y cualquier optimización que hayas hecho.",
      "Un trazador de rayos, aunque sea uno simple en el procesador (CPU), para mostrar que entiendes el transporte de luz.",
      "Textos cortos que expliquen cómo funciona una técnica y las decisiones que tomaste, con sus ventajas y desventajas."
    ],
    faqs: [
      {
        question: "¿Qué hace un programador de gráficos (graphics programmer)?",
        answer: "Un programador de gráficos escribe el código que convierte los datos del juego en imágenes en pantalla. Eso incluye iluminación, sombras, materiales, posprocesamiento y optimizar el renderizador para que alcance su tasa de fotogramas (FPS) en cada plataforma objetivo."
      },
      {
        question: "¿Debería aprender OpenGL o Vulkan primero?",
        answer: "Muchas personas empiezan con OpenGL porque es más simple para poner algo en pantalla y enseña los conceptos centrales del pipeline de renderizado. Vulkan y DirectX 12 están más cerca de lo que usan los motores modernos, así que aprender uno de ellos después es un buen paso."
      },
      {
        question: "¿Cuántas matemáticas necesita la programación de gráficos?",
        answer: "Bastantes, en comparación con la mayoría de los puestos de programación. El álgebra lineal es esencial, y también usarás trigonometría, algo de cálculo y probabilidad para la iluminación y el muestreo. Puedes aprenderlas junto a tus proyectos."
      },
      {
        question: "¿Cuál es la diferencia entre un programador de gráficos (graphics programmer) y un artista técnico?",
        answer: "Un programador de gráficos crea los sistemas de renderizado y las técnicas de bajo nivel. Un artista técnico trabaja entre el arte y el código, escribiendo shaders, herramientas y flujos que ayudan a los artistas a usar bien esos sistemas."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "network-engineer",
    name: "Network Engineer",
    esName: "ingeniero de red",
    title: "Cómo ser ingeniero de red (network engineer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un ingeniero de red (network engineer) en videojuegos multijugador: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un ingeniero de red (network engineer) en videojuegos hace que el multijugador funcione: mantienen el estado del juego sincronizado entre jugadores y servidores, manejan la latencia (el retraso de la conexión) y las desconexiones, y frenan las trampas donde pueden. Cuando el juego en línea se siente fluido y justo, este es el trabajo detrás.",
    responsibilities: [
      "Diseñar y crear la arquitectura multijugador del juego, como cliente-servidor o entre pares (peer-to-peer), y decidir sobre qué manda el servidor.",
      "Sincronizar el estado del juego entre jugadores y servidores usando replicación, serialización (convertir los datos en un formato que se puede enviar) y la capa de red del motor.",
      "Ocultar la latencia con predicción en el cliente, reconciliación, interpolación, compensación de retraso o retroceso (rollback) para que el juego se sienta receptivo.",
      "Reducir el ancho de banda enviando solo los datos que cada jugador necesita, comprimiendo las actualizaciones y eligiendo ritmos de actualización adecuados.",
      "Mantener el servidor como autoridad y validar la entrada del cliente para limitar las trampas, y trabajar con los equipos de seguridad en amenazas como los ataques DDoS (ataques que saturan un servidor con tráfico para tumbarlo).",
      "Reproducir y corregir desincronizaciones, desconexiones y problemas de retraso usando registros, capturas de paquetes y latencia y pérdida de paquetes simuladas.",
      "Dar soporte a servidores dedicados, emparejamiento de partidas (matchmaking) y servicios en línea, y ayudar al equipo a prepararse para picos de tráfico en el lanzamiento y durante las actualizaciones.",
      "Trabajar con programadores de jugabilidad y diseñadores para que las características nuevas funcionen bien en multijugador desde el inicio.",
      "Mantener documentación clara de la arquitectura de red, los protocolos y los pasos de depuración para el mantenimiento futuro y para compartir conocimiento."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/network-engineer-salary-SRCH_KO0,16.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/listing/network-engineer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Network-Engineer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ Network Programmer Profile (en inglés: perfil del puesto de network programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/network-programmer/"
      },
      {
        name: "Fast-Paced Multiplayer article series by Gabriel Gambetta (en inglés: serie de artículos sobre multijugador de ritmo rápido)",
        url: "https://www.gabrielgambetta.com/client-server-game-architecture.html"
      },
      {
        name: "Gaffer On Games by Glenn Fiedler (en inglés: artículos de red y física de juegos)",
        url: "https://gafferongames.com/"
      },
      {
        name: "Source Multiplayer Networking by Valve (en inglés: red multijugador de Source, de Valve)",
        url: "https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking"
      },
      {
        name: "Networking Overview for Unreal Engine by Epic Games (en inglés: resumen de red para Unreal Engine)",
        url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/networking-overview-for-unreal-engine"
      },
      {
        name: "Game Networking Resources Repository by ThusSpokeNomad (en inglés: repositorio de recursos de red para juegos)",
        url: "https://github.com/0xFA11/MultiplayerNetworkingResources"
      },
      {
        name: "Real-Time Game Server Internals: Basic Theory, Architecture, Optimization, Auto-Scaling by Aleksei Elivanov (en inglés: interior de un servidor de juego en tiempo real: teoría, arquitectura y optimización)",
        url: "https://betterprogramming.pub/real-time-game-server-internals-basic-theory-architecture-optimization-auto-scaling-b2070aa803d9"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "Multiplayer Game Programming: Architecting Networked Games by Josh Glazer and Sanjay Madhav (en inglés)",
        url: "https://www.amazon.com/Multiplayer-Game-Programming-Architecting-Networked-ebook/dp/B0189RXWJQ/"
      },
      {
        name: "Development and Deployment of Multiplayer Online Games by 'No Bugs' Hare (en inglés)",
        url: "https://www.amazon.com/Development-Deployment-Multiplayer-Online-Games/dp/3903213160/"
      },
      {
        name: "Multiplayer Game Development with Unreal Engine 5 by Marco Secchi (en inglés)",
        url: "https://www.amazon.com/Multiplayer-Game-Development-Unreal-Engine/dp/1803232870/"
      }
    ],
    tools: [
      "Motores de juego",
      "C#",
      "C++",
      "Unreal Engine Replication",
      "Unity Netcode for GameObjects",
      "Photon",
      "Steamworks",
      "Wireshark",
      "tcpdump",
      "Clumsy",
      "Docker",
      "Linux"
    ],
    steps: [
      {
        title: "Aprende los fundamentos de las redes",
        body: "Entiende TCP y UDP (los dos protocolos principales para enviar datos por la red), direcciones IP, puertos, NAT (la traducción de direcciones que hace tu router), latencia, pérdida de paquetes y ancho de banda. Herramientas como Wireshark, ping y traceroute te ayudan a ver estos conceptos en acción."
      },
      {
        title: "Escribe código en red desde cero",
        body: "Crea un cliente y un servidor simples con sockets (los extremos de una conexión de red) en C++ o C#. Enviar mensajes de un lado a otro por tu cuenta hace más fácil de entender cada marco de nivel más alto."
      },
      {
        title: "Estudia la arquitectura de juegos multijugador",
        body: "Aprende los modelos cliente-servidor frente a entre pares, la autoridad del servidor, la predicción en el cliente, la interpolación, la compensación de retraso y el retroceso (rollback). El Game Networking Resources Repository (enlazado abajo) reúne muchos de los artículos clásicos sobre estos temas."
      },
      {
        title: "Usa la capa de red de tu motor",
        body: "Crea un juego multijugador pequeño con el sistema de replicación de Unreal o una solución de red de Unity como Netcode for GameObjects. Pruébalo con retraso y pérdida de paquetes simulados."
      },
      {
        title: "Aprende lo básico de servidores, nube y seguridad",
        body: "Familiarízate con Linux, operar servidores dedicados, alojamiento en la nube, herramientas de monitoreo y amenazas comunes como las trampas y los ataques DDoS. Algunos puestos de ingeniero de red se enfocan mucho en este lado de infraestructura."
      },
      {
        title: "Muestra un proyecto multijugador que funcione y postúlate",
        body: "Postúlate a puestos de programador de red, en línea, de servidor o de jugabilidad con experiencia multijugador. Lee cada oferta con atención, porque el título puede significar código de red del juego o infraestructura de servidores."
      }
    ],
    skills: [
      {
        title: "Protocolos de red",
        body: "TCP, UDP y cómo la confiabilidad, el orden y el tamaño de los paquetes afectan a un juego en tiempo real."
      },
      {
        title: "Ocultar la latencia",
        body: "Predicción, interpolación y reconciliación para que los juegos se sientan receptivos a pesar del retraso de la red."
      },
      {
        title: "Optimización del ancho de banda",
        body: "Serialización, compresión y enviar solo lo que cada jugador realmente necesita."
      },
      {
        title: "Seguridad y mentalidad antitrampas",
        body: "Mantener el servidor como autoridad y nunca confiar en los datos que vienen del cliente."
      },
      {
        title: "Depuración de sistemas distribuidos",
        body: "Reproducir problemas que solo pasan con retraso, pérdida de paquetes o muchos jugadores a la vez, usando registros y capturas de paquetes."
      }
    ],
    portfolio: [
      "Un juego o prototipo multijugador jugable que funcione por una red real, no solo en una computadora.",
      "Videos que comparen el comportamiento con y sin retraso simulado, mostrando tu predicción o interpolación en funcionamiento.",
      "Código fuente de un cliente y un servidor que escribiste, incluido cómo serializas y envías el estado del juego.",
      "Un texto sobre un problema de desincronización, trampas o ancho de banda que encontraste y cómo lo resolviste.",
      "Cualquier configuración de servidor, monitoreo o prueba de carga que hayas hecho, si apuntas a puestos enfocados en infraestructura."
    ],
    faqs: [
      {
        question: "¿Qué hace un ingeniero de red (network engineer) en el desarrollo de juegos?",
        answer: "En los juegos, el título suele cubrir hacer que el multijugador funcione: sincronizar el estado del juego entre jugadores y servidores, ocultar la latencia y mantener las conexiones estables y seguras. Algunos puestos se inclinan hacia la infraestructura de servidores, el monitoreo y la escala para los lanzamientos."
      },
      {
        question: "¿Programar la red de un juego es difícil?",
        answer: "Es una de las áreas más retadoras porque tratas con retraso, pérdida de paquetes y muchas computadoras a la vez, y los errores pueden ser difíciles de reproducir. Empezar con proyectos pequeños de sockets y agregar complejidad paso a paso lo hace manejable."
      },
      {
        question: "¿Debería usar TCP o UDP para un juego multijugador?",
        answer: "Los juegos de ritmo rápido suelen usar UDP con una capa de confiabilidad propia, porque TCP puede quedarse esperando paquetes perdidos. Los juegos por turnos más lentos suelen usar TCP o WebSockets porque la simplicidad importa más que cada milisegundo."
      },
      {
        question: "¿Qué es la predicción en el cliente?",
        answer: "La predicción en el cliente permite que el juego de un jugador aplique sus entradas de inmediato en vez de esperar al servidor. Cuando llega el resultado con autoridad del servidor, el cliente se corrige si los dos no coinciden, lo que mantiene los controles con sensación receptiva."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "physics-programmer",
    name: "Physics Programmer",
    esName: "programador de física",
    title: "Cómo ser programador de física (physics programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de física (physics programmer) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de física (physics programmer) simula el movimiento, la gravedad y las colisiones: personajes, vehículos, proyectiles y objetos destructibles. Ajusta la simulación para que se sienta bien sin exigir demasiado en cada fotograma.",
    responsibilities: [
      "Crear las simulaciones físicas fundamentales para el movimiento de personajes, las colisiones, las interacciones con objetos y la dinámica del entorno, cuidando una jugabilidad realista y atrapante.",
      "Ajustar el balance entre fidelidad y rendimiento, identificando cuellos de botella e implementando optimizaciones para mantener una tasa de fotogramas (FPS) fluida y minimizar el uso de recursos de cómputo.",
      "Calibrar la gravedad, la fricción, la restitución (cuánto rebota un objeto) y otras propiedades físicas para lograr la sensación de jugabilidad buscada, ajustando el balance entre el realismo y experiencias divertidas y agradables para el jugador.",
      "Conectar las simulaciones físicas con la animación, el renderizado, el audio y las mecánicas de jugabilidad para crear un mundo de juego cohesionado y receptivo.",
      "Crear comportamiento físico único para vehículos, efectos de muñeco de trapo (ragdoll), entornos dinámicos, objetos destructibles y otros elementos de jugabilidad.",
      "Crear documentación clara de los parámetros físicos, los cálculos y las decisiones de diseño para facilitar el mantenimiento futuro y la colaboración.",
      "Usar los datos de la simulación física para mover eventos dinámicos del entorno, activar secuencias guionadas e influir en elementos de jugabilidad como el comportamiento de los enemigos, los efectos del clima y la deformación de objetos, creando un mundo de juego dinámico y en evolución.",
      "Desarrollar sistemas para propiedades realistas de los materiales como la elasticidad, la flotabilidad y la dinámica de fluidos, creando interacciones inmersivas con los objetos y el entorno."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/physics-programmer-salary-SRCH_KO0,18.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/position/physics-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Physics-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ Physics Programmers Profile (en inglés: perfil del puesto de physics programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/physics-programmer/"
      },
      {
        name: "Introduction to Physics Programming YouTube Series by Gustavo Oliveira (en inglés: serie de YouTube de introducción a la programación de física)",
        url: "https://www.youtube.com/watch?v=erLT9HsllJU&ab_channel=GustavoOliveira"
      },
      {
        name: "Video Game Physics Tutorial by Toptal (en inglés: tutorial de física para videojuegos)",
        url: "https://www.toptal.com/developers/game/video-game-physics-part-i-an-introduction-to-rigid-body-dynamics"
      },
      {
        name: "Game Physics Articles by Glenn Fiedler (Gaffer On Games) (en inglés: artículos de física para juegos)",
        url: "https://gafferongames.com/categories/game-physics/"
      },
      {
        name: "Ten Minute Physics by Matthias Müller (en inglés: física en diez minutos)",
        url: "https://matthias-research.github.io/pages/tenMinutePhysics/"
      },
      {
        name: "Box2D Publications and GDC Talks by Erin Catto (en inglés: publicaciones y charlas de Box2D)",
        url: "https://box2d.org/publications/"
      },
      {
        name: "Game Physics Series by Allen Chou (en inglés: serie de física para juegos)",
        url: "http://allenchou.net/game-physics-series/"
      },
      {
        name: "The Ultimate Guide for Physics in Game Development! by Will Hess (en inglés: guía definitiva de física en el desarrollo de juegos)",
        url: "https://www.youtube.com/watch?v=3lBYVSplAuo&ab_channel=WillHess"
      },
      {
        name: "Physics for Game Programmers - GDC Talk by Richard Tonge (en inglés: charla de la GDC sobre física para programadores de juegos)",
        url: "https://www.gdcvault.com/play/1017643/Physics-for-Game"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "Game Physics Engine Development by Ian Millington (en inglés)",
        url: "https://www.amazon.com/Game-Physics-Engine-Development-Commercial-Grade/dp/0123819768/"
      },
      {
        name: "Real-Time Collision Detection by Christer Ericson (en inglés)",
        url: "https://www.amazon.com/Real-Time-Collision-Detection-Interactive-Technology/dp/1558607323"
      },
      {
        name: "Physics for Game Developers: Science, math, and code for realistic effects by David Bourg and Bryan Bywalec (en inglés)",
        url: "https://www.amazon.com/Physics-Game-Developers-Science-realistic/dp/1449392512/"
      },
      {
        name: "Game Physics by David H. Eberly (en inglés)",
        url: "https://www.amazon.com/Game-Physics-David-H-Eberly/dp/0123749034"
      }
    ],
    tools: [
      "Motores de juego",
      "C++",
      "Git",
      "CMake",
      "NVIDIA PhysX",
      "Havok Physics",
      "Jolt Physics",
      "Chaos Physics (Unreal)",
      "Bullet Physics",
      "Box2D",
      "Rapier"
    ],
    steps: [
      {
        title: "Repasa matemáticas y mecánica",
        body: "Repasa vectores, matrices, cuaterniones y cálculo básico, junto a las leyes de Newton, el momento y el movimiento rotacional. El código de física es en su mayoría estas ideas convertidas en números que se actualizan en cada fotograma."
      },
      {
        title: "Escribe una simulación física simple",
        body: "Empieza con partículas bajo gravedad, luego agrega resortes y colisiones simples. Compara métodos de integración como Euler explícito y Euler semiimplícito para ver por qué importa la estabilidad."
      },
      {
        title: "Aprende detección de colisiones",
        body: "Implementa pruebas de esfera, caja y cápsula, luego estudia métodos de fase amplia como las jerarquías de volúmenes envolventes y algoritmos de fase estrecha como SAT y GJK (algoritmos que comprueban si dos formas se tocan)."
      },
      {
        title: "Crea un motor de cuerpos rígidos",
        body: "Agrega rotación, generación de contactos y un solucionador basado en impulsos. La serie de YouTube Introduction to Physics Programming, de Gustavo Oliveira (enlazada abajo), es una buena compañía."
      },
      {
        title: "Estudia motores de física de producción",
        body: "Lee la documentación y el código fuente de motores abiertos como Bullet o Jolt, y aprende cómo se configura y ajusta la física integrada en Unity (PhysX) y Unreal (Chaos). Fíjate en cómo cambian precisión por velocidad y estabilidad."
      },
      {
        title: "Haz que la física se sienta bien y postúlate",
        body: "Crea una demo de jugabilidad, como vehículos, muñecos de trapo (ragdolls) o destrucción, que sea estable y divertida. Luego postúlate a puestos de programador de física, de jugabilidad o de motor."
      }
    ],
    skills: [
      {
        title: "Matemáticas aplicadas",
        body: "Vectores, matrices, cuaterniones e integración numérica que puedas depurar con confianza."
      },
      {
        title: "Detección de colisiones",
        body: "Formas, partición espacial y generación de contactos rápida y confiable."
      },
      {
        title: "Estabilidad numérica",
        body: "Evitar que las simulaciones tiemblen, exploten o atraviesen paredes."
      },
      {
        title: "Rendimiento",
        body: "Escribir código pensado para la memoria caché, a menudo multihilo, que maneje muchos cuerpos en cada fotograma."
      },
      {
        title: "Ajuste para la jugabilidad",
        body: "Apartarse del realismo donde haga falta para que los vehículos, personajes y objetos se sientan bien al jugar."
      }
    ],
    portfolio: [
      "Un motor de física o una simulación que escribiste tú, con código fuente y un video de demostración.",
      "Un proyecto de detección de colisiones que muestre la fase amplia y la fase estrecha trabajando juntas.",
      "Una característica física enfocada en la jugabilidad, como un vehículo, un muñeco de trapo o una cuerda, que se sienta bien de controlar.",
      "Comparaciones de problemas de estabilidad antes y después de tus correcciones, como temblores u objetos que se atraviesan entre sí.",
      "Una explicación corta de las matemáticas detrás de un sistema, escrita para que otro programador pueda seguirla."
    ],
    faqs: [
      {
        question: "¿Qué hace un programador de física (physics programmer) en los juegos?",
        answer: "Un programador de física crea y ajusta los sistemas que hacen que los objetos se muevan, colisionen y reaccionen, desde controladores de personaje y vehículos hasta muñecos de trapo y destrucción. Ajusta el balance entre realismo, estabilidad, rendimiento y cómo se siente al jugar."
      },
      {
        question: "¿Necesitas un título en física para ser programador de física?",
        answer: "No. La mayoría de los programadores de física tienen una base de programación con matemáticas sólidas. Necesitas entender bien la mecánica y los métodos numéricos, pero puedes aprenderlos con libros, cursos y creando tus propias simulaciones."
      },
      {
        question: "¿Los juegos usan física real?",
        answer: "Los juegos usan física simplificada. Los motores aproximan el comportamiento real con métodos rápidos que se mantienen estables con un paso de tiempo fijo, y los diseñadores suelen ajustar valores como la gravedad o la fricción para que el juego se sienta mejor de lo que se sentiría con un realismo estricto."
      },
      {
        question: "¿Qué motores de física usan los estudios de juegos?",
        answer: "Entre las opciones comunes están NVIDIA PhysX, Havok, Jolt y Bullet, además de la física integrada en Unity, Unreal y Godot. Algunos estudios también escriben física propia para necesidades concretas, como los vehículos."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "tools-programmer",
    name: "Tools Programmer",
    esName: "programador de herramientas",
    title: "Cómo ser programador de herramientas (tools programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de herramientas (tools programmer) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de herramientas (tools programmer) crea los editores y los flujos que llevan el contenido al juego (pipelines) que el resto del equipo usa todos los días: editores de niveles, importadores, sistemas de compilación y vistas de depuración. Las buenas herramientas convierten una hora de trabajo manual en un botón.",
    responsibilities: [
      "Diseñar y desarrollar herramientas que agilicen los flujos de trabajo, aumenten la eficiencia de artistas y diseñadores, y agreguen funciones nuevas a los editores existentes.",
      "Adaptar herramientas de terceros e integrarlas en el flujo de desarrollo del juego (pipeline), optimizando el rendimiento y la facilidad de uso.",
      "Desarrollar scripts (código que controla el comportamiento del juego) y herramientas de automatización para agilizar flujos de trabajo, manejar la manipulación de datos y reducir el esfuerzo manual en distintas etapas del desarrollo.",
      "Ayudar a artistas, diseñadores y programadores a usar bien las herramientas propias, ofreciendo capacitación y documentación para aprovecharlas al máximo.",
      "Aprender de forma continua lenguajes de programación, bibliotecas y características del motor nuevas para mejorar las herramientas existentes y desarrollar soluciones nuevas.",
      "Analizar el uso de las herramientas y los datos, identificar problemas frecuentes e implementar optimizaciones para mejorar la eficiencia y la velocidad del flujo de trabajo.",
      "Crear documentación clara y detallada para las herramientas propias y las API internas (interfaces con las que otros programas se comunican con tu sistema), facilitando el mantenimiento futuro y el uso por parte de otros desarrolladores.",
      "Trabajar de cerca con artistas, diseñadores, programadores y otros departamentos para entender sus necesidades, recoger comentarios y adaptar las herramientas a flujos de trabajo concretos."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/tools-programmer-salary-SRCH_KO0,16.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/position/tools-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Tools-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ Tools Engineer Profile (en inglés: perfil del puesto de tools engineer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/tools-engineer/"
      },
      {
        name: "What I Learned About Tools Development From Games Industry Legends - GDC Talk by David Lightbown (en inglés: charla de la GDC sobre lo aprendido del desarrollo de herramientas)",
        url: "https://www.youtube.com/watch?v=Zp4tJQJKIPs&ab_channel=GDC"
      },
      {
        name: "What Do Tool Programmers Do? by 80Level (en inglés: qué hacen los programadores de herramientas)",
        url: "https://80.lv/articles/what-do-tool-programmers-do/"
      },
      {
        name: "What’s a Tools Engineer? by Bungie (en inglés: qué es un ingeniero de herramientas, según Bungie)",
        url: "https://www.bungie.net/7/en/News/article/50492"
      },
      {
        name: "Extending the Editor (Unity Manual) (en inglés: ampliar el editor, manual de Unity)",
        url: "https://docs.unity3d.com/Manual/ExtendingTheEditor.html"
      },
      {
        name: "Dear ImGui (en inglés: biblioteca de interfaz gráfica inmediata)",
        url: "https://github.com/ocornut/imgui"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "Game Development Tool Essentials by Alessandro Ardolino and others (en inglés)",
        url: "https://www.amazon.com/Game-Development-Tool-Essentials-Ardolino/dp/1430267003"
      },
      {
        name: "Designing the User Experience of Game Development Tools by David Lightbown (en inglés)",
        url: "https://www.amazon.com/Designing-User-Experience-Development-Tools/dp/148224019X/"
      },
      {
        name: "Game Engine Architecture by Jason Gregory (en inglés)",
        url: "https://www.amazon.com/Engine-Architecture-Third-Jason-Gregory/dp/1138035459/"
      },
      {
        name: "Foundations of Game Engine Development by Eric Lengyel (en inglés)",
        url: "https://www.amazon.com/dp/B087C1X587"
      }
    ],
    tools: [
      "Motores de juego",
      "Git",
      "Perforce",
      "Python",
      "C++",
      "C#",
      "Qt",
      "Dear ImGui",
      "WPF",
      "MEL (Maya Embedded Language)",
      "Houdini",
      "Blender",
      "CMake",
      "Jenkins",
      "PyCharm"
    ],
    steps: [
      {
        title: "Aprende los lenguajes con los que se crean las herramientas",
        body: "C++ y C# son comunes para herramientas del editor, y Python se usa mucho para automatización y en programas de creación de contenido como Maya, Houdini y Blender. Manejar con soltura al menos dos de estos es una gran ventaja."
      },
      {
        title: "Entiende cómo se hacen los juegos",
        body: "Aprende cómo los archivos del juego viajan desde el programa del artista hasta el motor: exportación, importación, procesamiento y versiones compiladas (builds). No puedes arreglar un flujo de trabajo hasta saber dónde duele."
      },
      {
        title: "Amplía el editor de un motor",
        body: "Escribe inspectores propios, ventanas del editor y validadores de archivos en Unity, o utilidades y complementos (plugins) del editor en Unreal. Godot también admite complementos del editor. Esto es el centro de la mayoría de los puestos de herramientas."
      },
      {
        title: "Crea interfaces de escritorio y automatización",
        body: "Aprende un sistema de interfaz de usuario (UI) como Qt, WPF o Dear ImGui, y escribe scripts que automaticen tareas repetitivas como exportar por lotes o renombrar archivos."
      },
      {
        title: "Haz herramientas para usuarios reales",
        body: "Únete a una game jam (un evento para crear un juego en poco tiempo) o a un equipo indie (independiente) y crea algo que les ahorre tiempo a tus compañeros. Ver a la gente usar tu herramienta te enseña más que cualquier tutorial."
      },
      {
        title: "Muestra el tiempo ahorrado y postúlate",
        body: "Presenta tus herramientas con el problema que resolvieron y el flujo de trabajo antes y después, y luego postúlate a puestos de programador de herramientas, de pipeline o generalista."
      }
    ],
    skills: [
      {
        title: "Empatía con el usuario",
        body: "Ver trabajar a artistas y diseñadores, hacer buenas preguntas y crear lo que realmente necesitan."
      },
      {
        title: "Desarrollo de interfaces de usuario",
        body: "Crear interfaces claras y receptivas que la gente usa durante horas todos los días."
      },
      {
        title: "Datos y flujos de contenido",
        body: "Formatos de archivo, serialización (convertir datos en un formato que se puede guardar o enviar), procesamiento de archivos y automatización de la compilación."
      },
      {
        title: "Scripting y automatización",
        body: "Usar Python y el scripting del motor para eliminar trabajo manual repetitivo."
      },
      {
        title: "Confiabilidad",
        body: "Escribir herramientas que no pierdan trabajo, den mensajes de error claros y manejen bien las entradas incorrectas."
      }
    ],
    portfolio: [
      "Dos o tres herramientas con videos que las muestren en uso, como una ampliación del editor de niveles, un validador de archivos o un exportador por lotes.",
      "Una descripción clara del antes y el después del flujo de trabajo que mejoró cada herramienta.",
      "Código fuente que muestre código de interfaz ordenado y un manejo de datos bien organizado.",
      "Un script o complemento de Python para Maya, Houdini, Blender u otro programa de creación de contenido.",
      "Documentación o una guía corta de usuario que hayas escrito para una de tus herramientas."
    ],
    faqs: [
      {
        question: "¿Qué hace un programador de herramientas (tools programmer)?",
        answer: "Un programador de herramientas crea el software que el resto del equipo usa para hacer el juego, como ampliaciones del editor, editores de niveles y de datos, importadores de archivos y automatización de la compilación. Su meta es que todos los demás sean más rápidos."
      },
      {
        question: "¿La programación de herramientas es una buena forma de entrar a la industria de los juegos?",
        answer: "Sí. Los puestos de herramientas valoran habilidades generales de software como interfaces de usuario, manejo de datos y automatización, que muchos programadores ya tienen. También es una buena forma de aprender cómo funciona todo el flujo de trabajo de un estudio."
      },
      {
        question: "¿Cuál es la diferencia entre un programador de herramientas (tools programmer) y un artista técnico?",
        answer: "Ambos mejoran los flujos de trabajo, pero un programador de herramientas suele crear herramientas de software y sistemas del editor más grandes, mientras que un artista técnico está más cerca del arte y se enfoca en shaders (programas que calculan cómo se dibuja la imagen), rigs (los huesos y controles con los que se anima un personaje) y scripts pensados para artistas."
      },
      {
        question: "¿Qué lenguajes usan los programadores de herramientas?",
        answer: "C++ y C# son comunes para herramientas del motor y del editor, y Python se usa mucho para automatización y complementos en programas de creación de contenido. Algunas herramientas también se crean con tecnologías web."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "ux-ui-programmer",
    name: "UX/UI Programmer",
    esName: "programador de interfaz y experiencia de usuario",
    title: "Cómo ser programador de interfaz y experiencia de usuario (UX/UI programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de interfaz y experiencia de usuario (UX/UI programmer; UX es experiencia de usuario y UI es interfaz de usuario) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de interfaz y experiencia de usuario (UX/UI programmer; UX es experiencia de usuario y UI es interfaz de usuario) crea los menús, los indicadores en pantalla (HUD) y las pantallas que usan los jugadores, y los conecta con los sistemas del juego. Le importa la entrada en cada dispositivo, diseños legibles en cada resolución e interfaces que respondan al instante.",
    responsibilities: [
      "Dar vida a menús, botones, indicadores en pantalla, inventarios, pantallas de personalización de personajes y otros elementos interactivos, cuidando que sean intuitivos, visualmente atractivos y receptivos a la entrada del jugador.",
      "Cuidar transiciones fluidas, tiempos de carga mínimos y una tasa de fotogramas (FPS) constante en distintos dispositivos y plataformas, entregando una experiencia de usuario fluida.",
      "Conectar los elementos de la interfaz con las mecánicas de jugabilidad, los datos del jugador y los eventos del juego, ofreciendo retroalimentación, información y opciones de control que mejoran la inmersión del jugador.",
      "Colaborar con diseñadores de experiencia de usuario para crear recorridos lógicos e intuitivos, guiando a los jugadores por las interacciones y características del juego sin esfuerzo.",
      "Cuidar que los elementos de la interfaz se puedan usar por jugadores con discapacidades visuales, auditivas o motoras, promoviendo la inclusión y experiencias diversas para los jugadores.",
      "Crear componentes, estilos y reglas de diseño de interfaz reutilizables para que cada pantalla se mantenga coherente con los estándares visuales que fijan los artistas y diseñadores de interfaz.",
      "Crear prototipos rápido para probar conceptos de interfaz, recoger comentarios de los jugadores y refinar los diseños de forma iterativa para optimizar la facilidad de uso y la experiencia del jugador.",
      "Trabajar de cerca con diseñadores de experiencia de usuario, artistas de interfaz y animadores para crear interfaces visualmente atractivas y funcionales que se alineen con la estética general y la historia del juego."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/ui-programmer-salary-SRCH_KO0,13.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/opening/ui-ux-developer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Ux-Ui-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "Game UI Database (en inglés: base de datos de interfaces de juegos)",
        url: "https://gameuidatabase.com/"
      },
      {
        name: "Getting Started with UI Toolkit by Unity Learn (en inglés: cómo empezar con UI Toolkit, de Unity Learn)",
        url: "https://learn.unity.com/tutorial/getting-started-with-ui-toolkit"
      },
      {
        name: "Your First Hour in UMG by Epic Games (en inglés: tu primera hora en UMG, de Epic Games)",
        url: "https://dev.epicgames.com/community/learning/courses/D7P/your-first-hour-in-umg"
      },
      {
        name: "Game Accessibility Guidelines (en inglés: guías de accesibilidad para juegos)",
        url: "https://gameaccessibilityguidelines.com/"
      },
      {
        name: "Game UX Resources for getting into the industry (en inglés: recursos de experiencia de usuario en juegos para entrar a la industria)",
        url: "https://medium.com/design-bootcamp/game-ux-resources-for-getting-into-the-industry-29350545017d"
      },
      {
        name: "What Is Games ‘User Experience’ (UX) and How Does It Help? (en inglés: qué es la experiencia de usuario en juegos y cómo ayuda)",
        url: "https://playerresearch.medium.com/what-is-games-user-experience-ux-and-how-does-it-help-ea35ceaa9f05"
      },
      {
        name: "Game UI Design: Everything You Need To Know (en inglés: diseño de interfaz para juegos: todo lo que necesitas saber)",
        url: "https://careerfoundry.com/en/blog/ui-design/game-ui-design/"
      }
    ],
    books: [
      {
        name: "The Gamer's Brain: How Neuroscience and UX Can Impact Video Game Design by Celia Hodent (en inglés)",
        url: "https://www.amazon.com/Gamers-Brain-Neuroscience-Impact-Design/dp/1498775500"
      },
      {
        name: "Game Usability (2nd Edition) by Katherine Isbister and Celia Hodent (en inglés)",
        url: "https://www.amazon.com/dp/0367619923"
      },
      {
        name: "Don't Make Me Think, Revisited: A Common Sense Approach to Web Usability by Steve Krug (en inglés)",
        url: "https://www.amazon.com/Dont-Make-Think-Revisited-Usability/dp/0321965515"
      },
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "What UX is Really About: Introducing a Mindset for Great Experiences by Celia Hodent (en inglés)",
        url: "https://www.amazon.com/What-Really-About-Celia-Hodent/dp/1032104449"
      },
      {
        name: "The Secret Science of Games by John Hopson (en inglés)",
        url: "https://www.amazon.com/The-Secret-Science-of-Games/dp/B0C3T6PSBS/"
      },
      {
        name: "The Design Of Everyday Things by Don Norman (en inglés)",
        url: "https://www.amazon.com/Design-Everyday-Things-Revised-Expanded/dp/0465050654"
      }
    ],
    tools: [
      "Motores de juego",
      "C++",
      "C#",
      "Unity UI Toolkit",
      "Unity UI (uGUI)",
      "Unreal Motion Graphics (UMG)",
      "Common UI (Unreal)",
      "Shader Graph",
      "Figma",
      "Adobe Photoshop",
      "After Effects",
      "Rive",
      "Coherent Gameface",
      "NoesisGUI"
    ],
    steps: [
      {
        title: "Aprende el sistema de interfaz de un motor",
        body: "Maneja con soltura Unreal Motion Graphics (UMG) o Unity UI Toolkit, incluidos los diseños, los anclajes, los estilos y cómo la interfaz recibe la entrada. Estas son las herramientas que usarás a diario."
      },
      {
        title: "Aprende lo básico del diseño de experiencia e interfaz de usuario",
        body: "Estudia la jerarquía, la legibilidad, la retroalimentación y cómo los jugadores recorren una pantalla con la vista. No serás el diseñador, pero entender su razonamiento te ayuda a crear su intención con precisión."
      },
      {
        title: "Crea la interfaz común de un juego desde cero",
        body: "Crea un menú principal, una pantalla de ajustes, indicadores en pantalla, un inventario y un cuadro de diálogo. Haz que funcionen con ratón, teclado y mando, incluido el foco y la navegación."
      },
      {
        title: "Separa la interfaz de la lógica del juego",
        body: "Aprende patrones como MVC o MVVM (formas de organizar el código separando los datos de la pantalla) y el enlace de datos para que la interfaz lea los datos del juego con limpieza y no se rompa cuando cambie la jugabilidad."
      },
      {
        title: "Practica la accesibilidad y el pulido",
        body: "Agrega escalado de texto, opciones amables con el daltonismo, reasignación de entradas y estados de foco claros, junto a animaciones y transiciones que se sientan receptivas. La Game UI Database (enlazada abajo) es genial para estudiar cómo los juegos publicados resuelven problemas de interfaz."
      },
      {
        title: "Crea un portafolio enfocado en interfaz y postúlate",
        body: "Muestra pantallas que implementaste desde una maqueta, con videos de ellas en acción, y postúlate a puestos de programador de interfaz, programador de jugabilidad o puestos inclinados al front-end (la parte visible que usa el jugador)."
      }
    ],
    skills: [
      {
        title: "Sistemas de interfaz del motor",
        body: "UMG, Unity UI Toolkit o sistemas parecidos, y sus particularidades de rendimiento."
      },
      {
        title: "Entrada y navegación",
        body: "Manejar el foco con mando, ratón, tacto y teclado para que cada pantalla funcione en cada plataforma."
      },
      {
        title: "Arquitectura de la interfaz",
        body: "Enlace de datos y separación ordenada entre la interfaz y el estado del juego."
      },
      {
        title: "Movimiento y retroalimentación",
        body: "Animar transiciones y respuestas para que la interfaz se sienta viva y clara."
      },
      {
        title: "Accesibilidad",
        body: "Crear texto escalable, contraste legible, controles reasignables y otras opciones dentro de la interfaz desde el inicio."
      }
    ],
    portfolio: [
      "Un conjunto de pantallas de juego implementadas (menú, indicadores en pantalla, inventario, ajustes) con video que muestre la navegación con mando y ratón.",
      "Una maqueta de Figma junto a tu implementación en el motor, para compararlas.",
      "Código fuente que muestre cómo tu interfaz está separada de la lógica de jugabilidad.",
      "Ejemplos de características de accesibilidad que creaste, como escalado de texto o reasignación de controles.",
      "Un desglose de una pantalla compleja, que explique el diseño, el flujo de datos y cómo maneja distintas resoluciones."
    ],
    faqs: [
      {
        question: "¿Qué hace un programador de interfaz (UI programmer) en los juegos?",
        answer: "Un programador de interfaz crea y conecta menús, indicadores en pantalla, inventarios y otras pantallas de la interfaz. Toma los diseños de los diseñadores de experiencia e interfaz de usuario, los implementa en el motor, los conecta con los datos del juego y hace que funcionen en distintos dispositivos de entrada y tamaños de pantalla."
      },
      {
        question: "¿Cuál es la diferencia entre un diseñador de interfaz y un programador de interfaz?",
        answer: "Un diseñador de interfaz decide cómo se debería ver y comportar la interfaz, normalmente en herramientas como Figma. Un programador de interfaz lo hace real en el motor, manejando el diseño, la entrada, los datos, la animación y el rendimiento."
      },
      {
        question: "¿Un programador de interfaz de juegos necesita habilidades de arte?",
        answer: "No muchas, pero un buen ojo ayuda. Entender el espaciado, la alineación y la tipografía te permite implementar los diseños con fidelidad y notar cuando algo se ve mal."
      },
      {
        question: "¿Por qué es difícil programar la interfaz de un juego?",
        answer: "La interfaz de un juego tiene que funcionar con mandos, ratón y tacto, muchas resoluciones e idiomas, y datos del juego que cambian todo el tiempo, y a la vez seguir siendo rápida. Manejar el foco, la navegación y los casos límite exigen mucho trabajo cuidadoso."
      }
    ]
  },
  {
    discipline: "programming",
    disciplineEs: "programación",
    slug: "vr-programmer",
    name: "VR Programmer",
    esName: "programador de realidad virtual",
    title: "Cómo ser programador de realidad virtual (VR programmer): qué hace, habilidades y portafolio | Ready Dev Start",
    description: "Qué hace un programador de realidad virtual (VR programmer; VR es la sigla en inglés de realidad virtual) en videojuegos: habilidades, ruta paso a paso, herramientas y qué mostrar en tu portafolio.",
    about: "Un programador de realidad virtual (VR programmer; VR es la sigla en inglés de realidad virtual) crea para visores, donde la tasa de fotogramas (FPS) y la comodidad van primero. Trabaja en el seguimiento, la locomoción (cómo se mueve el jugador dentro del mundo virtual), la interacción con las manos y el rendimiento, porque un fotograma perdido en realidad virtual puede hacer que un jugador se sienta mareado.",
    responsibilities: [
      "Comprensión profunda de las plataformas de realidad virtual (Meta Quest, SteamVR, PlayStation VR2, etc.), el estándar OpenXR, el pipeline de renderizado (la secuencia de pasos que convierte los datos en imagen), los métodos de entrada propios de la realidad virtual y la simulación física adaptada a experiencias de realidad virtual.",
      "Crear interacciones intuitivas y cómodas para navegar entornos virtuales, manipular objetos e interactuar con otros jugadores en realidad virtual.",
      "Ajustar el balance entre la fidelidad visual y una tasa de fotogramas (FPS) fluida, minimizando la latencia (el retraso entre tu movimiento y lo que ves) y el posible mareo por movimiento para cuidar una experiencia de realidad virtual cómoda y agradable.",
      "Implementar soluciones de audio espacial para mejorar la inmersión y usar tecnologías de retroalimentación háptica (vibraciones que se sienten en las manos) para crear interacciones táctiles creíbles dentro del entorno virtual.",
      "Adaptar motores de juego existentes como Unity o Unreal Engine a las necesidades del desarrollo en realidad virtual, manejando los requisitos propios de cada plataforma y las consideraciones de optimización.",
      "Aprender de forma continua sobre tecnologías emergentes de realidad virtual, avances de hardware y mejores prácticas para mantener las experiencias de realidad virtual nuevas e impactantes.",
      "Identificar y corregir problemas de rendimiento, fallos de renderizado y problemas de interacción únicos del desarrollo en realidad virtual, cuidando una experiencia pulida y funcional."
    ],
    salaries: [
      {
        name: "InGameJob",
        url: "https://ingamejob.com/en/salaries"
      },
      {
        name: "Glassdoor",
        url: "https://www.glassdoor.com/Salaries/vr-programmer-salary-SRCH_KO0,13.htm"
      },
      {
        name: "Salary.com",
        url: "https://www.salary.com/research/salary/hiring/vr-programmer-salary"
      },
      {
        name: "ZipRecruiter",
        url: "https://www.ziprecruiter.com/Salaries/Vr-Programmer-Salary#Yearly"
      }
    ],
    resources: [
      {
        name: "ScreenSkills’ VR Programmer Profile (en inglés: perfil del puesto de VR programmer)",
        url: "https://www.screenskills.com/job-profiles/browse/games/programming/virtual-reality-vr-programmer/"
      },
      {
        name: "VR Development Pathway by Unity Learn (en inglés: ruta de desarrollo en realidad virtual de Unity Learn)",
        url: "https://learn.unity.com/pathway/vr-development"
      },
      {
        name: "VR Development for Beginners 2025 - How to get started by Valem Tutorials (en inglés: desarrollo en realidad virtual para principiantes 2025)",
        url: "https://www.youtube.com/watch?v=i3DbJwy0R6E&ab_channel=ValemTutorials"
      },
      {
        name: "OpenXR Overview by the Khronos Group (en inglés: resumen de OpenXR del Khronos Group)",
        url: "https://www.khronos.org/openxr/"
      },
      {
        name: "The Design of Virtual and Augmented Reality (en inglés: el diseño de la realidad virtual y aumentada)",
        url: "https://aliheston.gitbook.io/the-design-of-virtual-and-augmented-reality/"
      },
      {
        name: "How to Become a VR Developer: A Beginner's Guide (en inglés: cómo ser desarrollador de realidad virtual: guía para principiantes)",
        url: "https://www.makeuseof.com/how-to-become-a-vr-developer/"
      },
      {
        name: "Virtual Reality Resources Repository by gruberdev (en inglés: repositorio de recursos de realidad virtual)",
        url: "https://github.com/gruberdev/vr-resources"
      },
      {
        name: "AR/VR Guide Repository by mikeroyal (en inglés: repositorio de guías de realidad aumentada y virtual)",
        url: "https://github.com/mikeroyal/AR-VR-Guide"
      }
    ],
    books: [
      {
        name: "Game Programming Patterns by Robert Nystrom (en inglés)",
        url: "https://www.amazon.com/Game-Programming-Patterns-Robert-Nystrom/dp/0990582906"
      },
      {
        name: "Unity in Action, Third Edition: Multiplatform game development in C# by Joe Hocking (en inglés)",
        url: "https://www.amazon.com/Unity-Action-Third-Joseph-Hocking/dp/1617299332/"
      },
      {
        name: "VR Developer Gems by William R. Sherman (en inglés)",
        url: "https://www.amazon.com/VR-Developer-Gems-William-Sherman/dp/1032475498/"
      },
      {
        name: "Augmented Reality with Unity AR Foundation by Jonathan Linowes (en inglés)",
        url: "https://www.amazon.com/Augmented-Reality-Unity-Foundation-cross-platform-ebook/dp/B0996TTM8Q/"
      },
      {
        name: "Enhancing Virtual Reality Experiences with Unity 2022 by Steven Antonio Christian (en inglés)",
        url: "https://www.amazon.com/Enhancing-Virtual-Reality-Experiences-Unity/dp/1804619531/"
      },
      {
        name: "Practical Augmented Reality: A Guide to the Technologies, Applications, and Human Factors for AR and VR by Steve Aukstakalnis (en inglés)",
        url: "https://www.amazon.com/Practical-Augmented-Reality-Technologies-Applications/dp/0134094239"
      }
    ],
    tools: [
      "Motores de juego",
      "C#",
      "C++",
      "Unity XR Interaction Toolkit",
      "OpenXR",
      "Meta XR SDK",
      "SteamVR",
      "Blender",
      "Maya",
      "Substance 3D",
      "Rider",
      "Git",
      "Perforce"
    ],
    steps: [
      {
        title: "Aprende Unity o Unreal para XR",
        body: "XR es la sigla en inglés de realidad extendida, el término que agrupa la realidad virtual y la aumentada. La mayoría de los juegos de realidad virtual se crean en Unity (C#) o Unreal (C++ y Blueprints). Aprende cómo cada uno configura un proyecto XR, sigue el visor y los controles, y renderiza para ambos ojos."
      },
      {
        title: "Aprende las cajas de herramientas de realidad virtual",
        body: "Familiarízate con OpenXR, el estándar multiplataforma, y con kits de nivel más alto como Unity XR Interaction Toolkit. Si apuntas a Meta Quest, aprende también el Meta XR SDK, que reemplazó el paquete anterior Oculus Integration. Entiende qué maneja cada capa por ti."
      },
      {
        title: "Consigue acceso a un visor y prueba todo el tiempo",
        body: "La realidad virtual se tiene que sentir para juzgarla. Prueba en hardware real seguido, porque los problemas de comodidad y escala rara vez aparecen en un monitor plano."
      },
      {
        title: "Crea las interacciones centrales de realidad virtual",
        body: "Implementa agarrar, lanzar, punteros de interfaz y locomoción tanto por teletransporte como suave. Agrega opciones de comodidad como viñetas y giro por pasos (snap turning)."
      },
      {
        title: "Aprende el rendimiento en realidad virtual",
        body: "La realidad virtual necesita una tasa de fotogramas (FPS) alta y estable, a menudo en hardware móvil en visores independientes. Aprende a medir el rendimiento con el profiler, reducir los draw calls (órdenes de dibujo que se envían a la GPU) y usar técnicas como el renderizado foveado (dibujar con más detalle donde miras) donde esté disponible."
      },
      {
        title: "Publica demos y postúlate",
        body: "Comparte versiones compiladas y jugables (builds) por itch.io o por los canales de desarrollador de una plataforma, graba videos y postúlate a puestos de programador de realidad virtual, de XR o de jugabilidad en estudios que hacen juegos inmersivos."
      }
    ],
    skills: [
      {
        title: "Programación de interacciones",
        body: "Agarrar, presencia de las manos, objetos basados en física y controles que se sientan naturales con manos y controles seguidos en el espacio."
      },
      {
        title: "Diseño de comodidad",
        body: "Reducir el mareo por movimiento con elecciones de locomoción, una tasa de fotogramas estable y un control cuidadoso de la cámara."
      },
      {
        title: "Optimización del rendimiento",
        body: "Alcanzar una tasa de fotogramas alta renderizando dos veces por fotograma, sobre todo en visores independientes."
      },
      {
        title: "Matemáticas 3D",
        body: "Transformaciones, cuaterniones y espacios de seguimiento para la cabeza, las manos y el área de juego."
      },
      {
        title: "Interfaz y audio espaciales",
        body: "Ubicar interfaces y sonido en el espacio 3D para que sean legibles y creíbles."
      }
    ],
    portfolio: [
      "Al menos un proyecto de realidad virtual que la gente pueda probar, con instrucciones claras sobre los visores compatibles.",
      "Grabaciones de interacciones como agarrar, lanzar y locomoción, capturadas desde dentro del visor.",
      "Ejemplos de opciones de comodidad que implementaste y por qué las elegiste.",
      "Resultados del profiler que muestren cómo lograste que una escena mantuviera una tasa de fotogramas estable.",
      "Código fuente de un sistema de interacción reutilizable, como un sistema de agarre o de herramientas."
    ],
    faqs: [
      {
        question: "¿Qué hace un programador de realidad virtual (VR programmer)?",
        answer: "Un programador de realidad virtual crea el código que hace funcionar las experiencias de realidad virtual: seguir el visor y las manos, manejar las interacciones y la locomoción, mantener alta la tasa de fotogramas (FPS) y cuidar que los jugadores estén cómodos."
      },
      {
        question: "¿Necesito un visor de realidad virtual para aprender desarrollo en realidad virtual?",
        answer: "Puedes empezar con los simuladores integrados en algunas cajas de herramientas, pero necesitarás un visor para juzgar bien la comodidad, la escala y las interacciones. Probar en hardware real es una parte esencial del trabajo."
      },
      {
        question: "¿Unity o Unreal es mejor para el desarrollo en realidad virtual?",
        answer: "Ambos se usan mucho. Unity es muy común para proyectos de realidad virtual independientes e indie (independientes), mientras que Unreal se elige a menudo para gráficos de alta gama. Elige el que encaje con los proyectos y estudios que te interesan."
      },
      {
        question: "¿Qué es OpenXR?",
        answer: "OpenXR es un estándar abierto del Khronos Group que da a los desarrolladores una sola API (interfaz con la que el código se comunica con el dispositivo) para muchos dispositivos de realidad virtual y aumentada (AR). Te permite escribir el código una vez y dar soporte a visores de distintos fabricantes."
      }
    ]
  }
];
