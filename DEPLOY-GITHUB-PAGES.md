# Euskadi con perro v1.3 - GitHub Pages

Objetivo: publicar `euskadiconperro.com` en GitHub Pages para evitar el bloqueo por IPs compartidas de Cloudflare.

## Configuración recomendada

- Repositorio: `euskadi-con-perro`
- Rama: `main`
- Source de Pages: `Deploy from a branch` → `main` → `/root`
- Dominio custom: `euskadiconperro.com`
- HTTPS: activar `Enforce HTTPS` cuando GitHub emita el certificado

## DNS recomendado

Para apex/root `euskadiconperro.com`, usar registros A de GitHub Pages:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

Para `www`:

- CNAME `www` → `<usuario-github>.github.io`

Importante: no usar proxy de Cloudflare para este dominio mientras dure el problema de bloqueos por IP compartida.
