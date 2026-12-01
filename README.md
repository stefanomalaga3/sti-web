# Sitio web STI · sti.net.pe

Sitio de **STI – Soluciones Técnicas de Ingeniería S.A.C.**, hecho con [Astro](https://astro.build) y publicado en GitHub Pages.
Cada cambio que se sube a la rama `main` se publica solo en unos 2 minutos (pestaña **Actions**).

## Cómo cambiar textos sin tocar código

Casi todo el contenido está en archivos de datos dentro de `src/data/`. Se pueden editar directo en GitHub (botón del lápiz):

| Archivo | Qué contiene |
|---|---|
| `sitio.json` | Razón social, lema, correo, teléfono, dirección, **RUC** |
| `servicios.json` | Las 6 tarjetas de servicios |
| `orientacion.json` | Industrias, equipos y condiciones del buscador de orientación técnica |
| `metodologia.json` | Las 4 etapas de "Cómo trabajamos" |
| `tecnicas.json` | Selector de técnica de ensayo (UT, MT, PT, PAUT, TOFD, RT, ET, HB) |
| `industrias.json` | Pestañas de sectores atendidos |
| `enfoque.json` | "Nuestro enfoque" y el bloque **En cifras** (`mostrarCifras: true` para mostrarlo cuando tengan los datos reales) |
| `preguntas.json` | Preguntas frecuentes |
| `nosotros.json` | Misión, visión y valores |
| `normas.json` | Franja de códigos y normas |

Brochures: sube los PDF a `public/brochures/` con los nombres indicados en `public/brochures/LEEME.md`. El botón "Brochure del sector" aparece solo cuando el archivo existe.

## Estructura

```
src/
├── pages/index.astro        Página de inicio: une las secciones en orden
├── layouts/BaseLayout.astro <head>, metadatos SEO, fuentes
├── components/              Una sección por archivo
│   ├── BarraUrgencia · Cabecera · Hero · Calculadora
│   ├── Normas · Nosotros · Servicios · Orientacion
│   ├── Metodologia · Tecnicas · Industrias · Enfoque
│   ├── Preguntas · Contacto · PiePagina
│   └── ui/                  Iconos reutilizables
├── data/                    Contenido editable (JSON)
├── lib/                     Lógica: calculadora, orientación, correos
├── scripts/                 Pestañas y estado compartido
└── styles/global.css        Colores y tipografía de marca
public/                      Logos, favicon, CNAME (dominio), brochures
```

## Trabajar en la computadora (opcional)

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev      # vista previa en http://localhost:4321
npm run build    # genera la carpeta dist/
```

## Dominio sti.net.pe

El archivo `public/CNAME` contiene `sti.net.pe`. En Punto.pe (NIC.pe) los DNS deben apuntar a GitHub Pages:

- Registros **A** de `sti.net.pe` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- Registro **CNAME** de `www` → `<usuario>.github.io`

Luego, en GitHub: **Settings → Pages → Custom domain** = `sti.net.pe` y activar **Enforce HTTPS**.

## Páginas

| Dirección | Archivo | Contenido |
|---|---|---|
| `/` | `src/pages/index.astro` | Portada con calculadora, servicios, mantenimiento, sectores, enfoque |
| `/nosotros/` | `src/pages/nosotros.astro` | Quiénes somos, enfoque y metodología |
| `/servicios/` | `src/pages/servicios/index.astro` | Todos los servicios, técnicas de ensayo y metodología |
| `/servicios/<id>/` | `src/pages/servicios/[id].astro` | Una página por servicio (se generan desde `servicios.json`) |
| `/mantenimiento/` | `src/pages/mantenimiento.astro` | Mantenimiento industrial |
| `/industrias/` | `src/pages/industrias/index.astro` | Sectores atendidos |
| `/industrias/<id>/` | `src/pages/industrias/[id].astro` | Una página por sector (se generan desde `industrias.json`) |
| `/orientacion/` | `src/pages/orientacion.astro` | Orientación técnica y selección de ensayo |
| `/contacto/` | `src/pages/contacto.astro` | Formulario y preguntas frecuentes |

Para agregar un servicio o un sector basta con añadir una entrada (con su `id`) en el JSON correspondiente: la página se crea sola. El menú se edita en `src/data/menu.json`.

**Ruta base:** mientras la web se vea en `stefanomalaga3.github.io/sti-web/`, el flujo de publicación usa `BASE_PATH: '/sti-web'`. Al conectar sti.net.pe, cambiar ese valor a `'/'` en `.github/workflows/deploy.yml`.

## Ilustraciones interactivas

| Componente | Dónde aparece |
|---|---|
| `sector/SectorInteractivo.astro` | Páginas de cada industria: escena "punto por punto", fallas comunes, "el mismo año, dos formas de vivirlo" y valor. Datos en `src/data/sectores/<id>.json`, dibujos en `src/assets/escenas/<id>.svg` (tomados de los brochures sectoriales). |
| `ilustraciones/EscaneoEspesores.astro` | Portada (mapa de espesores animado) |
| `ilustraciones/Ciclo.astro` | Portada y Nosotros |
| `ilustraciones/AnimacionEND.astro` | Técnicas de ensayo (UT, MT, PT, PAUT, TOFD, RT, ET, dureza) |
| `ilustraciones/VeredictoFFS.astro` | Servicio de aptitud para el servicio |
| `ilustraciones/GraficoVida.astro` | Servicio de vida remanente |
| `ilustraciones/MatrizRiesgo.astro` | Servicio de inspección basada en riesgo |
| `ilustraciones/RecorridoFalla.astro` | Servicio de análisis de falla |
| `ilustraciones/HazopNodo.astro` | Servicio de estudios de riesgos |
| `ilustraciones/AntesDespues.astro` | Mantenimiento (deslizador antes / después) |
| `ilustraciones/EquipoIlustrado.astro` | Orientación técnica (equipo con el daño marcado) |

Todas respetan la preferencia "reducir movimiento" del sistema y funcionan con el dedo en celular.
