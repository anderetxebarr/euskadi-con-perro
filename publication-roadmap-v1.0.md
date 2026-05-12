# Euskadi con Perro - Publication roadmap v1.0

Fecha: 2026-05-10
Dominio preferido: euskadiconperro.com
Estado RDAP: Verisign devuelve 404 para EUSKADICONPERRO.COM, señal de que no aparece registrado en RDAP en este momento. Confirmar en registrador antes de compra.

## Recomendación ejecutiva

Publicar como web estática low-cost:

1. Comprar dominio `euskadiconperro.com`.
2. Alojar en Cloudflare Pages o Netlify Free.
3. Activar SSL, redirección www/no-www, sitemap, robots y Search Console.
4. Medir 2-4 semanas antes de añadir anuncios reales.
5. Añadir comentarios reales solo en fase 2, con backend/moderación, no en la primera publicación.

## Alternativas de publicación

### Opción A - Cloudflare Pages + Cloudflare Registrar

Coste inicial estimado:
- Dominio .com: aprox. 10-15 €/año, según precio de registro vigente.
- Hosting estático: 0 €/mes en Cloudflare Pages.
- SSL/CDN/DNS: 0 €/mes incluido.

Mantenimiento estimado:
- 10-15 €/año dominio.
- 0 €/mes hosting si el tráfico es bajo/normal.
- 1-2 h/mes para revisar datos, enlaces oficiales, Search Console y pequeñas mejoras.

Ventajas:
- Muy barato.
- Rápido.
- Buen rendimiento global.
- Analytics privacy-first incluidos según Cloudflare Pages.
- Encaja perfecto con HTML estático.

Contras:
- Gestión algo más técnica que un WordPress.
- Comentarios dinámicos requieren una solución adicional.

Recomendación: mejor opción para este MVP.

### Opción B - Netlify Free + dominio en registrador externo

Coste inicial estimado:
- Dominio .com: aprox. 10-20 €/año.
- Hosting: 0 €/mes en Netlify Free.
- SSL/CDN: 0 €/mes incluido.

Mantenimiento estimado:
- 10-20 €/año dominio.
- 0 €/mes hosting en fase inicial.
- 1-2 h/mes.

Ventajas:
- Muy cómodo para desplegar desde Git.
- Previews fáciles.
- Custom domains con SSL en plan Free.

Contras:
- Modelo de créditos/uso; normalmente suficiente para MVP, pero hay que vigilar si crece.
- Analytics más completos suelen empujar a planes de pago.

### Opción C - WordPress barato

Coste inicial estimado:
- Dominio: 10-20 €/año.
- Hosting WordPress básico: 3-10 €/mes.
- Tema/plugins: 0-100 €/año, según elección.

Mantenimiento estimado:
- 50-160 €/año mínimo.
- Más tiempo de actualizaciones, seguridad, plugins y copias.

Ventajas:
- Comentarios y ratings más fáciles.
- Panel visual para editar contenido.

Contras:
- Más mantenimiento.
- Más riesgo de lentitud, spam y seguridad.
- Peor para un MVP estático que ya está funcionando.

No recomendado para la primera publicación salvo que prioricemos comentarios desde el día 1.

### Opción D - Webflow/Carrd/constructores visuales

Coste inicial estimado:
- Dominio: 10-20 €/año.
- Plan web: 19-30 €/mes aprox. según herramienta.

Mantenimiento estimado:
- 230-360 €/año o más.

Ventajas:
- Edición visual sencilla.

Contras:
- Coste innecesario para esta web.
- Menos control técnico/SEO fino.

No recomendado para este caso.

## Comentarios y valoraciones

Fase 1, publicación inicial:
- No activar comentarios reales.
- Mostrar estructura preparada: resumen de comunidad, botón de opinar, pero sin aceptar datos todavía.
- Evitar ratings en schema hasta tener datos reales.

Fase 2, si hay tráfico:
- Añadir formulario con moderación.
- Opciones: Tally/Formspree/Airtable/Google Forms al principio; Supabase/Cloudflare D1 si se quiere algo propio.
- Coste estimado: 0-10 €/mes al inicio.

## Coste recomendado para publicar

Mínimo realista:
- Año 1: 10-20 € si usamos hosting gratuito y solo compramos dominio.
- Mes a mes: 0 € hosting.
- Mantenimiento operativo: 1-2 h/mes.

Con medición/crecimiento:
- Año 1: 10-50 €.
- Si añadimos formularios, email o automatización: 0-15 €/mes.

## Checklist antes de publicar

1. Confirmar compra de dominio.
2. Revisar uso de marca/logo Euskadi Basque Country: evitar apariencia oficial salvo autorización.
3. Revisar textos legales mínimos: aviso legal, privacidad, cookies si hay tracking no esencial, contacto.
4. Sustituir o suavizar cualquier rating demo antes de indexar.
5. Activar sitemap.xml y robots.txt con dominio final.
6. Configurar Search Console.
7. Configurar Cloudflare Web Analytics o alternativa sin cookies.
8. Revisar enlaces oficiales principales.
9. Publicar.
10. Medir 2-4 semanas: impresiones, clics, páginas indexadas, búsquedas y eventos.

## Próxima acción recomendada

Aprobar Opción A: Cloudflare Pages + compra de `euskadiconperro.com` si sigue disponible.

No ejecutar compra ni publicación sin aprobación explícita de Ander.
