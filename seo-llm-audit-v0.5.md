# SEO / LLM audit v0.5

## Fortalezas

- Intención muy concreta: perros en Euskadi, playas por horario, txakurgunes, mapas y fuentes oficiales.
- Tablas estructuradas con entidades locales: playa, municipio, dirección, periodo, horario y fuente.
- Enlaces a Google Maps y fuentes oficiales, útil para usuarios y para modelos que extraen contexto.
- `hreflang` para los 24 idiomas oficiales de la UE más `x-default`.
- URLs estáticas por idioma, mejor que traducción dinámica por JavaScript.
- Sin dependencia de tracking, anuncios ni APIs externas.

## Debilidades

- Las tablas siguen usando muchos datos base en inglés en las versiones no españolas. Para SEO fuerte, cada idioma debería traducir también filas, notas y FAQs.
- Falta crear páginas individuales por ficha: `/playas/zarautz-con-perro/`, `/en/dog-beaches/zarautz/`, etc.
- Falta sitemap.xml y robots.txt para publicación real.
- Falta `last reviewed` por fila.
- Falta contenido editorial único por idioma: FAQs, intro local y consejos prácticos.

## Recomendación

Como MVP local está bien para validar arquitectura. Antes de publicar, haría v0.6 con:

1. sitemap.xml multilingüe;
2. páginas individuales para 10-20 lugares clave;
3. FAQ por idioma;
4. traducción completa de tablas principales en EN/FR/DE/ES primero;
5. fecha de revisión por fila;
6. sustituir logo SVG por asset oficial autorizado si procede.
