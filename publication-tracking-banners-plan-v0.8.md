# Plan de publicación, tracking y banners v0.8

## Estado recomendado

La web está lista para revisión local avanzada, pero no para publicación directa sin resolver:

1. dominio real;
2. sustitución de `https://example.com` en `sitemap.xml` y `robots.txt`;
3. decisión sobre uso del logo Euskadi Basque Country;
4. política de privacidad básica si se instala tracking;
5. aviso de afiliación/publicidad si se activan banners monetizados.

## Publicación low-cost recomendada

### Opción recomendada: Cloudflare Pages o Netlify

- Coste inicial: 0 €.
- Web estática rápida.
- HTTPS incluido.
- Deploy desde carpeta o repositorio.
- Fácil rollback.

### Dominio

Comprar solo cuando Ander apruebe publicar. Candidatos:

- `euskadiconperro.com`
- `euskadiconperro.es`
- `dogfriendlyeuskadi.com`
- `euskadidogfriendly.com`

Recomendación inicial: `.com` si está disponible; `.es` si se quiere sesgo local.

## Tracking recomendado

### Fase 1: privacidad y coste bajo

Usar Cloudflare Web Analytics o Plausible.

- Cloudflare Web Analytics: gratis, simple, sin cookies intrusivas.
- Plausible: más claro y profesional, pero de pago.

Métricas mínimas:

- visitas totales;
- páginas más vistas;
- país/idioma aproximado;
- clicks a Google Maps;
- clicks a fuente oficial;
- clicks a banners;
- búsquedas o filtros usados si se implementa medición propia.

### Fase 2: Search Console

Imprescindible tras publicar:

- enviar sitemap;
- ver queries reales;
- detectar páginas indexadas;
- medir CTR;
- ver errores de cobertura.

### Fase 3: eventos propios simples

Sin invadir privacidad:

- `click_maps`;
- `click_official_source`;
- `click_banner_slot`;
- `language_change`;
- `filter_table`.

## Banners: dónde y cuáles

### Ubicaciones recomendadas

1. **Banner principal bajo hero**
   - Objetivo: alojamiento dog-friendly, escapadas o comparador.
   - Mejor para monetización general.

2. **Banners intermedios antes de playas**
   - Objetivo: productos de playa/perro.
   - Ejemplos: toallas, bebederos, arneses, protectores de coche.

3. **Banner contextual en ficha individual**
   - Objetivo: muy alta intención.
   - Ejemplo: si el usuario mira Playa Zarautz, mostrar alojamiento cerca o kit de playa.

4. **Banner en rutas**
   - Objetivo: productos de paseo.
   - Ejemplos: correa larga, GPS, mochila, snacks.

### Qué NO recomiendo al inicio

- Google AdSense desde el día uno: paga poco con poco tráfico y puede ensuciar la web.
- Popups.
- Banners animados agresivos.
- Afiliados no relacionados con perros/viaje.

### Qué recomiendo primero

1. Afiliación contextual Amazon/tiendas mascotas solo si hay tráfico.
2. Booking/Awin/Travelpayouts para alojamiento pet-friendly cuando haya páginas por ciudad.
3. Patrocinio local directo si aparecen visitas: residencias caninas, tiendas, alojamientos rurales.

## Decisión recomendada

Publicar primero sin banners reales, solo con espacios preparados. Medir tráfico 2-4 semanas. Si hay señales, activar banners contextuales empezando por enlaces de alojamiento dog-friendly y productos básicos de perro viajero.
