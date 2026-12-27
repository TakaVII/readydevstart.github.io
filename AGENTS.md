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
