# EMIRA — página web

Página de **EMIRA** (Equipo EM MALDI-TOF para la Identificación de Resistencia Antimicrobiana),
IBaViM, Facultad de Farmacia y Bioquímica, Universidad de Buenos Aires. Dominio: <https://emira.ffyb.uba.ar>.

Sitio estático sin dependencias: `index.html`, los estilos en `css/emira.css` y el código en `js/app.js` (arma cada sección
a partir de los datos). Tiene modo claro/oscuro y español/inglés. No hay paso de compilación.

## Dónde se edita el contenido

Todo el contenido está en `js/data.js`:

| Constante | Qué es | Fuente |
|---|---|---|
| `MT_PEOPLE` | integrantes (`member`), director (`director`) y colaboradores (`collab`) | autores de MALDI-TAG en Zenodo |
| `MT_PUBS` | artículos | PubMed; cada entrada lleva su DOI |
| `MT_TOOLS` | herramientas de software | registros de Zenodo (DOI de todas las versiones) |
| `MT_NEWS` | novedades | fechas de Zenodo y de PubMed |
| `MT_THESES` | tesis en curso | — |
| `MT_CONTACT` | correo de contacto | — |

Antes de agregar un artículo o una noticia, verificar el DOI en <https://doi.org>.

## Ver la página en la computadora

```bash
python3 -m http.server 8000
```

y abrir <http://localhost:8000>.

## Publicar con GitHub Pages

1. Subir este repositorio a GitHub.
2. *Settings → Pages*: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. El archivo `CNAME` ya tiene `emira.ffyb.uba.ar`. En *Settings → Pages → Custom domain* tiene que figurar ese dominio.
4. DNS (lo configura el CECIN de la FFyB, que administra `ffyb.uba.ar`):
   - `CNAME` de `emira.ffyb.uba.ar` apuntando a `<cuenta>.github.io` (la cuenta u organización de GitHub dueña del repositorio).
   - Recomendado: `TXT` `_github-pages-challenge-<cuenta>.emira.ffyb.uba.ar` con el código que da GitHub en
     *Settings → Pages → Add a domain* de la cuenta u organización, para verificar el dominio.
   - Si `ffyb.uba.ar` o `uba.ar` tienen registros CAA, tienen que permitir `letsencrypt.org` (el HTTPS lo emite GitHub).
5. Cuando el DNS responda, activar *Enforce HTTPS*.
