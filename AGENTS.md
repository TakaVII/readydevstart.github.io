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
