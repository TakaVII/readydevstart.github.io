# Ready Dev Start: reglas para agentes

## Español: regla permanente (Ulises, 26 dic 2026)

Todo contenido nuevo de Ready Dev Start se publica en inglés Y en español.
Ninguna página en español se publica sin pasar el proceso completo:

1. **Traductor**: traduce desde el inglés final, con el glosario de abajo.
   Entrega el texto en español y la lista de dudas de término.
2. **4 reader sims ciegos al original**: reciben solo el texto en español,
   nunca el inglés ni la intención. Ninguno habla inglés. Reportan dónde se
   trabaron, qué frase suena a traducción, qué palabra no usarían y qué
   entendieron mal, citando la frase exacta.
   - México, 22, estudiante, primer juego en Godot, lee en el móvil.
   - Colombia/Argentina, 28, dev junior buscando trabajo en la industria.
   - Venezuela, 25, indie solo, conexión justa, busca plantillas y publicar.
   - España, 30, dev con experiencia. Marca fricción de registro; no veta:
     manda el español neutro latino, que es la audiencia mayoritaria.
   Canales de lectura: comprensión, fluidez, registro y acción (¿sé qué
   hacer después de leer?).
3. **Redactor**: aplica el feedback. Si un sim entendió mal una idea, se
   reescribe la idea, no solo la palabra. Actualiza el glosario con cada
   decisión nueva.
4. **Verificación**: segunda pasada de sims solo si hubo reescritura mayor.
   Revisión de AI tells sobre el español final, enlaces internos, hreflang
   recíproco, desktop y móvil. Recién ahí se publica y entra al sitemap.

Las guías nuevas nacen bilingües desde el outline: traducir un outline
aprobado es más barato que traducir miles de palabras cerradas.

## Arquitectura de idiomas

- Inglés en la raíz, español en `/es/`. Ninguna URL en inglés se mueve.
- Secciones existentes conservan el slug en inglés bajo `/es/`
  (`/es/blueprints/game-design-doc/`). Las guías por género usan slug
  localizado en cada idioma, con el par registrado en `src/i18n.ts`.
- `translatedPairs` en `src/i18n.ts` es el único registro de páginas que
  existen en ambos idiomas. hreflang, el selector de idioma, los enlaces
  internos y el sitemap leen de ahí. Agrega el par en el mismo PR que
  publica la página en español, nunca antes: nada de hreflang a un 404.
- Cada idioma se canoniza a sí mismo. Nunca canonical de español a inglés.
- Selector `English | Español` en el header, sin banderas y sin redirección
  por IP. Enlaza a la página equivalente; si no hay traducción, a `/es/` y
  lo indica. Dentro de `/es/`, un enlace a una página todavía en inglés se
  etiqueta como tal.
- Copy sobrio y plano. Cero em dashes en copy público.

## Glosario ES inicial

Se quedan en inglés, porque así se buscan y así aparecen en ofertas y en la
industria: gameplay, build, pitch, pitch deck, one-pager, press kit,
wishlist, scope, platformer (con "juego de plataformas" la primera vez),
quest, indie, dev, QA, nombres de rol (concept artist, gameplay
programmer) con explicación en español.

Se traducen siempre igual:
- game design doc -> documento de diseño de juego (GDD)
- playtest -> prueba de juego
- job boards -> páginas de empleo
- career guide -> guía de carreras
- templates -> plantillas
- equipment (sección) -> herramientas
- tools -> herramientas populares (sección), herramientas (genérico)
- portfolio -> portafolio
- scholarship -> beca
- hold your spot -> reserva tu cupo
- storefronts -> tiendas

Registro: español neutro latino, de tú. "Computadora", no "ordenador".
"Crear tu estudio", no "montar tu estudio". Evitar calcos: "lado a lado",
"rutas de carrera", "suman" por "agregan".

## Glosario ES: decisiones Oleada 1 (sims MX, CO/AR, VE, España)

Los sims sin inglés se traban con la jerga dada por sabida. Regla nueva:
todo término en inglés que se quede lleva glosa en español en su primera
aparición EN CADA PÁGINA (cada página se lee sola desde búsqueda).

- wishlist -> lista de deseos de Steam (wishlist) la primera vez
- build -> versión compilada y jugable del juego; ojo, "builds" de
  personaje son combinaciones, no confundir
- scope -> alcance (tamaño del proyecto); scope creep -> el alcance crece
  sin control
- core loop -> bucle principal como término principal
- press kit -> paquete de prensa (press kit); lo descargable es el
  comunicado de prensa, decirlo claro
- publisher -> empresa que publica (y a veces financia) juegos
- greyboxing -> prototipo con formas simples, sin arte final
- crunch -> horas extra excesivas y sostenidas
- hotfix -> parche urgente
- gameplay -> jugabilidad
- feature -> característica, nunca "función" (choca con código)
- vertical slice -> versión corta del juego con la calidad final
- sala de nivel, nunca "cuarto"
- celular para el dispositivo del lector; "móvil" solo como plataforma
- diapositiva en pitch deck, no "lámina"
- comisión de la tienda, no "corte"
- IVA la primera vez que aparezca VAT
- números en prosa con formato ES: miles con punto, decimales con coma
  (1.600 horas, 20,8 %); "6 o más", no "6+"
- cápsula de Steam -> imagen principal del juego en la tienda
- dueños estimados -> personas que tienen el juego en su cuenta
- nada de "lote que corre", "poner en la fila", "datos tal como están":
  son calcos de batch/queue/as is

## Glosario ES: decisiones Oleada 2 (sims MX, CO/AR, VE, España)

- Nombres de rol en inglés con equivalencia ES visible también en listas
  laterales, no solo en la tarjeta. Siglas que no coinciden con el español
  se explican: AI es la sigla en inglés de IA, VR de realidad virtual,
  PR de relaciones públicas. HR/IP/UAT/UI no se dejan como sigla suelta.
- user acquisition -> conseguir jugadores nuevos con anuncios; se
  diferencia de performance marketing (ajustar el gasto con datos).
- LiveOps -> operar un juego ya lanzado (LiveOps); nunca "juegos en vivo"
  a secas, se lee como transmisiones.
- dueños del cronograma -> responden por el cronograma. desbloquea al
  equipo -> resuelve lo que está frenando al equipo. reportes que se
  aplican -> reportes para reproducir y corregir. servicios sanos ->
  servicios funcionando. números debajo del juego -> los números del
  juego. leer el espacio / se lee como -> entender el espacio / parece.
  graba a mano (foley) -> crea con objetos reales en un estudio.
- briefs -> instrucciones creativas (briefs); stakeholders y storytelling
  no quedan como glosa en inglés. tableros (dashboards) -> paneles.
  flujo de caja -> flujo de efectivo. captación de usuarios -> conseguir
  jugadores nuevos. relaciones humanas -> trato y comunicación con
  personas.
- pipeline -> flujos que llevan el contenido al juego; rig/rigging,
  mocap -> captura de movimiento, reel -> video de muestra de tu trabajo,
  props -> objetos del escenario, HUD -> indicadores en pantalla,
  NPC -> personajes no jugables, lore -> trasfondo del mundo,
  cutscenes -> escenas cinematográficas, UV -> coordenadas que dicen qué
  parte de la textura va en cada punto, scripting -> escribir código que
  controla el comportamiento del juego.
- Recursos externos con título en inglés llevan explicación corta en
  español cuando el título no se entiende solo, y se avisa el idioma.
- Footer ES: juego de plataformas, no platformer a secas; lista de
  deseos de Steam, no wishlists a secas. Correo: date de baja, no cancela.

## Glosario ES: decisiones Oleada 3 (67 roles, sims MX, CO, VE, España)

- Título de página de rol: "Cómo ser <nombre ES corto> (<Name EN>): qué
  hace, habilidades y portafolio | Ready Dev Start". Español primero: el
  nombre en inglés primero frenaba a los sims sin inglés. esName corto y
  sin paréntesis dentro (va en el encabezado y en la barra lateral); la
  explicación larga va en el about. La description no promete cifras de
  salario; los recursos de salarios son enlaces externos en inglés y los
  montos suelen ser de EE. UU., decirlo antes de los botones.
- FAQ: ninguna pregunta solo con el cargo en inglés; equivalencia en
  español cercana, siempre.
- junior -> junior (iniciales) la primera vez por página; puestos
  afines, no cercanos; casos límite, no extremos; viñetas en tu
  currículum, no puntos.
- Calcos prohibidos en roles: siéntete cómodo con -> aprende a usar /
  maneja con soltura (y sin masculino genérico dirigido al lector);
  corriendo en un motor -> funcionando/integrado; limpio (código,
  mallas, rigs) -> ordenado / sin errores; sensato -> adecuado;
  presupuesto de polígonos/rendimiento -> límite; lecturas por insights
  -> conclusiones/hallazgos; atrapante -> que enganche; se siente bien
  por feel -> funciona bien; defender por champion -> velar por /
  impulsar; descargas de información -> soltar toda la información de
  golpe; escritura corta y con golpe -> breve y contundente;
  compromisos que tomaste por trade-offs -> decisiones y sus ventajas y
  desventajas; claves del juego -> códigos gratuitos del juego;
  reseñas y avances -> reseñas y artículos previos al lanzamiento;
  puntos de dolor -> problemas frecuentes; salud de servidores ->
  estado de los servidores; piezas a entregar -> materiales que debes
  entregar; desarmar una campaña/característica -> analizar/dividir;
  familiarízate con -> aprende a usar; aprendizajes -> conclusiones;
  responder por el presupuesto -> ser responsable de; ajustes de
  balance -> ajustes de equilibrio; decisiones de cartera -> decisiones
  sobre qué juegos aprobar, seguir o cancelar; se transfiere bien ->
  sirve también para; velocidad de fotogramas -> tasa de fotogramas
  (FPS); llamada de dibujo -> draw call con glosa; sobredibujo ->
  overdraw con glosa; flujos de renderizado -> pipeline de
  renderizado; herramientas personalizadas -> herramientas propias;
  equilibrar el balance -> ajustar el balance; dirección y evasión ->
  steering (guiado: perseguir, huir, esquivar); robots de prueba ->
  pruebas automáticas; capas de depuración -> overlays de depuración;
  perfilar/perfilado -> medir con el profiler (herramienta que muestra
  qué parte del código tarda más); recursos de audio -> archivos de
  sonido; talento de voz -> actores de voz; trabajo tercerizado ->
  trabajo subcontratado; detrás de cámaras -> detrás de escena;
  localización de fans -> localización hecha por fans; mesa de ayuda ->
  herramientas de soporte; muchos sombreros -> cumplen varias
  funciones.
- stakeholders nunca "personas interesadas": se nombra a las partes
  según contexto (dirección, socios, inversores, equipo, clientes).
- Siglas que no coinciden con el español se explican en llano y la
  sigla queda como término buscable, sin repetir "por su sigla en
  inglés" en cada aparición: GOAP (el personaje arma un plan de
  acciones), A* (algoritmo de ruta más corta), IA de utilidad (puntúa
  opciones y elige la mejor), HLSL/GLSL (lenguajes de shaders), DAW
  (programa de edición y producción de audio), CAT/LQA, MDA, KPI, CRM,
  UTM, PR, ROI, PMP (certificación de gestión de proyectos).
- "101" en títulos de recursos lleva glosa "(guía introductoria)".
- Herramientas nombradas llevan su tipo en la primera mención o en la
  lista (PureRef reúne referencias visuales; Marmoset Toolbag es un
  visor en tiempo real; Twine/Ink/Yarn Spinner son de narrativa
  interactiva; Crowdin/Phrase/Smartcat son plataformas de
  localización; TestRail/Zephyr gestionan casos de prueba; Wwise/FMOD
  son middleware de audio que conecta el sonido con el motor). Sin
  precios ni "gratis" que el inglés no diga.
- Equivalencias fijadas: concept artist -> artista conceptual;
  storyboard artist -> artista de storyboard (guion gráfico como
  explicación); VFX artist/animator -> artista/animador de efectos
  visuales; UX/UI artist -> artista UX/UI; UX/UI designer -> diseñador
  de experiencia e interfaz; game designer -> diseñador de juegos;
  narrative designer -> diseñador narrativo; rigging artist -> artista
  de rigging; foley artist -> artista de foley; voiceover artist ->
  actor de voz; composer -> compositor de videojuegos; tester y
  playtester quedan como término principal con glosa "probador" (el
  esName de playtester es "probador de juego" para no duplicar el
  título); customer support -> agente de soporte al jugador; LiveOps
  engineer -> ingeniero LiveOps; publishing manager -> gerente de
  publicación; user acquisition -> especialista en adquisición de
  jugadores (conseguir jugadores nuevos con anuncios como explicación);
  performance marketer -> especialista en publicidad por resultados;
  community manager -> gestor de comunidad; network engineer ->
  ingeniero de red (lo multijugador va en el about).
- Aclaraciones tempranas que los sims pidieron: animador usa rigs,
  rigging los construye; audio producer no compone como trabajo
  principal; localization tester necesita leer el idioma de origen, el
  español nativo solo no basta; QA analyst planifica y analiza, tester
  ejecuta contra un plan, playtester comenta la experiencia; AI
  programmer es lógica de enemigos hecha a mano, no IA generativa;
  graphics programmer es programación con matemáticas, no arte;
  operations manager se usa para LiveOps y para operaciones del
  estudio; roles senior (executive producer, business development,
  campaign/performance) se marcan como no primer puesto sin inventar
  ruta junior.

## Glosario ES: decisiones SEO 27 dic 2026 (sims MX, CO/AR, VE, España)

Bloques nuevos de getting-started, game-engines, game-design-doc, hubs de
Quest Logs y Career Guide y Steam Auditor. Manda el neutro latino; España
marca registro, no veta.

- mediana se explica en su primera aparición por página: el punto medio,
  la mitad ganó más y la mitad ganó menos. Una mediana por rango de precio
  lleva el efecto de selección junto a la cifra (mirar solo juegos de más
  de US$10 deja fuera a la mayoría de proyectos de aficionados; no es una
  receta de precio). Una tasa alta en un género con pocos lanzamientos
  (72) se advierte como muestra chica: unos pocos éxitos mueven el
  porcentaje, no empujar ese género como viable para un equipo chico.
- full-game revenue -> ingresos por vender el juego base (sin compras
  dentro del juego), una sola vez y sin repetir la frase. named data
  firms -> fuentes identificadas, con nombre y año junto a cada cifra.
  Dos cuidados -> dos advertencias. qué parte -> qué porcentaje.
- Comisión de Steam: los tramos 25 % y 20 % aplican solo sobre la parte
  que pase de US$10 millones y US$50 millones. Ingresos netos de Valve =
  bruto menos impuestos, reembolsos y contracargos; bruto = todo lo que
  pagaron los compradores. Decirlo en llano, no solo "netos".
- Unity: el umbral de Personal es ingresos y financiamiento sumados
  (Total Finances), no US$200.000 de cada uno. seat -> licencia por
  persona, nunca "puesto". GDevelop Pro: obligatorio solo para empresas
  sobre el umbral; como persona no hace falta para vender. Construct:
  evento se glosa como regla «cuando pase esto, haz esto otro» y el
  límite gratis se marca como de prueba, sin inventar escala.
  comprométete con él -> quédate con ese hasta terminar. Sin "recién
  para" (registro rioplatense).
- GDD: decir qué formato elegir y por qué (PDF para leer o imprimir,
  Google Docs editable con cuenta de Google, copiar texto plano sin
  cuenta y liviano con conexión justa). Queda fuera, no "fuera de forma
  explícita". capture su esencia, no "su onda". cozy -> tranquilo y
  acogedor (cozy) la primera vez y luego solo acogedor. mouse, no
  ratón. puzzle -> rompecabezas. en una sola sesión, no "en una
  sentada". fotogramas por segundo (FPS), no tasa de cuadros.
- MDA lleva glosa llana en el hub (mecánicas, dinámicas y estética: las
  reglas, lo que pasa al jugarlas y lo que siente el jugador). supera el
  día de salida -> prepárate para el lanzamiento.
- Career hub: mapea -> reúne; en una sola pasada -> en un solo lugar.
  Honestidad sin prometer empleo LatAm: muchas ofertas piden inglés y
  remoto no significa contratar desde cualquier país, revisar cada
  oferta (igual que job-boards ES). Atajo visible si ya programas:
  roles de programación.
- Auditor: feature categories -> categorías de características (feature
  es característica, nunca función; también en el texto visible que
  genera el JS, sin tocar claves ni datos). free to play (gratis para
  jugar) en la rúbrica visible. pulsa/casilla -> toca/cuadro. Nada de
  "quita motivos para que una visita se vaya": se reescribe la idea.
- Precios de cursos en ES con US$ (US$449), porque el $ solo se lee como
  moneda local en buena parte de LatAm. El EN puede quedar con $.

## Glosario ES: decisiones guía platformer 2D (27 dic 2026)

Guía por género "Cómo hacer un juego de plataformas 2D (platformer)"
(`/es/guias/como-hacer-un-platformer-2d/`). Manda el neutro latino.

- coyote time se queda como término principal en inglés, con glosa en
  español la primera vez en cada página (saltar un poco después de
  dejar el borde); no se traduce a "tiempo coyote".
- checkpoint -> punto de control como término principal.
- tile -> casilla (la casilla del nivel); tileset -> piezas cuadradas
  reutilizables para niveles, con glosa.
- hook -> gancho como término principal (la idea que detiene a
  desconocidos), con hook solo como glosa si hace falta.
- break-even -> punto de equilibrio como término principal.
- wishlist -> lista de deseos (de Steam) como término principal.
- scope -> alcance como término principal (tamaño del proyecto).
- build -> versión compilada (y jugable) como término principal; no
  confundir con builds de personaje.
