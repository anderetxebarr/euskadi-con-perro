# Euskadi con Perro v0.9 - Comentarios y valoraciones

## Observación de mercado

- RedCanina funciona principalmente como guía/listado editorial largo con mapa y secciones por comunidad; no prioriza comentarios de usuarios dentro de cada fila.
- SrPerro se posiciona como guía dog-friendly/directorio editorial, con valor en selección y fichas, no como tabla masiva con conversación debajo.
- BringFido no fue accesible por bloqueo Cloudflare en esta revisión, pero su patrón conocido de marketplace/directorio es ficha por lugar con reviews, no comentarios dentro de una tabla principal.

## Recomendación

No poner comentarios abiertos debajo de cada fila. Mejor arquitectura:

1. Tabla principal: decisión rápida, fuentes oficiales, Maps y resumen de comunidad.
2. Ficha individual: valoración 1-5, comentarios, fecha de visita, etiquetas útiles y moderación.
3. Moderación: obligatorio revisar o filtrar antes de publicar; evitar datos personales, insultos y spam.
4. SEO: las opiniones reales pueden enriquecer cada ficha, pero no conviene inventar reseñas ni marcar ratings en schema hasta que existan datos reales.

## Implementado en este MVP

- Se corrige la imagen rota del badge UE.
- Se sustituye el badge por uno más parecido a bandera UE: fondo azul y 12 estrellas en círculo, con texto de guía independiente.
- Se añade columna de comunidad en la tabla de playas como maqueta.
- Se añade sección `Valoraciones y comentarios de usuarios` con formulario demo sin backend.
- Dominio preferido documentado: `euskadiconperro.com`.
