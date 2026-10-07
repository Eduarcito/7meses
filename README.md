# LOVEFLIX — Un año de nosotros

Sitio de aniversario de Elizabeth y Eduardo. React + Vite, sin servicios externos.
Fecha de inicio confirmada: 7 de octubre de 2025. Primer aniversario: 7 de octubre de 2026.

## Ejecutar

- `npm install` si faltan dependencias.
- `npm run dev` para desarrollo.
- `npm run lint` para revisar el código.
- `npm test` comprueba fechas, los 12 capítulos y todos los archivos preparados.
- `npm run build` genera la versión publicable en `dist/`.
- `npm run preview` permite comprobar esa versión.

## Qué incluye

Entrada con la foto de pareja y un perfil compartido; los perfiles individuales
anteriores siguen disponibles para conservar sus listas y progreso. Inicio reducido
a un avance silencioso y una tarjeta de temporada. «Reproducir» comienza siempre
el capítulo 1 desde cero; «Ver temporada» abre los 12 episodios mensuales.

Dentro de la temporada están los episodios, las fotos del álbum con filtros y
flechas de teclado, los 9 videos originales en Extras y la carta. Se conservan
búsqueda, favoritos por perfil, dedicatorias y progreso para continuar capítulos.
El avance se puede pausar y no se inicia automáticamente con movimiento reducido.

La edición de aniversario añade una bienvenida dedicada a Elizabeth, el saludo
del 7 de octubre (hora de Guatemala), una carta dentro de un sobre interactivo y
acceso al siguiente capítulo sin esperar al final. El inicio sigue sin carruseles
de fotos. Los textos de la carta son una propuesta editable, no hechos inventados
sobre eventos concretos. Los textos personalizados que ya existan en el navegador
se conservan; la carta nueva es la predeterminada para una instalación nueva.

Las 58 fotos y los 9 videos originales están conservados. Los videos largos se
solicitan al abrir el reproductor; la galería carga sus imágenes según se necesitan.
La música se pausa mientras se muestra el reproductor. No requiere descargar canciones.

## Personalizar

En el pie de página, **Personalizar nuestra historia** permite cambiar nombres,
fecha, carta y mensajes. El editor permite exportar e importar una copia JSON.
Sus cambios se guardan únicamente en el navegador y origen actuales; no se
sincronizan entre dispositivos, puertos ni perfiles de navegador.

Para que todos vean los mismos textos al publicar, cambia `defaults` en
`src/data/anniversary.js` usando los valores de tu copia JSON y recompila.
La carta y las 12 dedicatorias iniciales son propuestas editables, no recuerdos
fechados extraídos de las fotos. Los recaps reúnen fotos por mes calendario:
octubre de 2025 a septiembre de 2026. Editar la fecha de inicio no cambia
las fechas reales de las fotos ni los meses de los videos ya renderizados.

- Fotos: `src/assets/photos/`; los nuevos JPEG, JPG, PNG y WebP se incluyen al recompilar.
- Videos: `src/assets/videos/`; sus títulos, portadas y descripciones están en
  `src/data/catalog.js`.
- Portada: fotografía original `4.jpeg`.
- Estilos activos: `src/App.css` y `src/index.css`.
- Los CSS antiguos de las carpetas de componentes permanecen como referencia
  y ya no se importan.

### Álbum My world

Importación local del 23 de septiembre de 2026 desde `iCloud Photos.zip`:
945 fotos añadidas (832,14 MB), 803 con fecha y 142 sin fecha confirmada.
No se encontraron duplicados exactos por SHA-256. Se conservaron las 58 fotos
y los 9 videos previos: el catálogo tiene 1.003 fotos, 9 videos originales
y los 12 nuevos recaps de la temporada.
Los 81 archivos de video del ZIP no se importaron; permanecen en la descarga
original. El usuario confirmó que los 1.026 archivos del ZIP pertenecen
íntegramente al álbum My world.

La galería admite un catálogo del álbum en `src/data/my-world.json` y copias de
sus imágenes en `public/memories/`. Los archivos se identifican por SHA-256 para
evitar duplicados exactos; si una foto ya existía, se conserva su identificador
y se reutiliza. La galería muestra tandas de 48 elementos y permite filtrar
por álbum y mes. Las flechas del visor siguen la selección filtrada completa,
incluidas las imágenes aún no mostradas por la paginación.

Las fechas importadas proceden de EXIF o de una fecha explícita en el nombre
del archivo. La fecha de descarga no se usa como fecha de la foto. Los archivos
sin fecha fiable se agrupan en «Sin fecha»; las fotos anteriores al inicio de
la relación conservan su fecha real. Los recaps usan solo las fotos fechadas
en el mes calendario correspondiente; las dedicatorias siguen siendo editables.

Los originales de `public/memories/` conservan sus bytes y sus metadatos y NO se
copian a la web publicable. Las imágenes servidas desde `public/web/` son copias
WebP de hasta 1600 px, sin EXIF ni GPS ni XMP. Los nueve videos anteriores tienen
copias H.264/AAC optimizadas sin metadatos de origen. Los recaps mantienen sus
MP4 HD completos. `src/data/delivery.json` relaciona cada original con su copia;
los identificadores de favoritos y progreso no cambian.

Esto elimina metadatos, no información que sea visible dentro de una foto o video.
Los perfiles de LOVEFLIX no protegen archivos privados. Un enlace público permite
que cualquiera con acceso vea y descargue los recuerdos; noindex no es una contraseña.

Mi lista y el progreso se guardan por perfil en el dispositivo actual. La selección
de perfiles es parte de la experiencia visual; no constituye un sistema de acceso.

## Temporada 1: recaps mensuales

Los 12 MP4 están en `public/episodes/`; el catálogo y el listado exacto de fotos
incluidas están en `src/data/episodes.json`. Son videos reales H.264/AAC, 1280×720,
24 fps, con portada, fecha de cada foto, movimiento de zoom suave, fondo desenfocado,
fundidos y música instrumental original sintetizada. No se modifican las imágenes
fuente. No se usan canciones comerciales ni servicios de generación externos.

Se incluyen las 590 fotos fechadas entre octubre de 2025 y septiembre de 2026.
Las 213 fotos fechadas anteriores y las 142 sin fecha del álbum siguen en la
galería, al igual que las 58 originales. Septiembre de 2026 contiene actualmente
3 fotos con fecha de captura confirmada. El usuario indicó que faltan más fotos
de ese mes: queda pendiente identificar ejemplos por nombre para corregir la
selección con evidencia. Las fechas de modificación de las 945 fotos del ZIP son
de septiembre de 2026 y corresponden a la exportación, no a su captura. No se
reasignan las 142 fotos sin fecha ni las de septiembre de 2025 por esa razón.

Cada foto aparece durante 3 segundos (meses grandes), 4 segundos (13–35 fotos)
o 5 segundos (hasta 12 fotos), más 4 segundos de portada y 4 de cierre.
La música tiene variaciones por capítulo y se repite cuando el video lo necesita.
Los capítulos admiten continuar, favoritos, descarga MP4 y pasar al siguiente
al terminar. Las dedicatorias se abren por separado sin sustituir el video.

Para regenerar en Windows con Python y los paquetes `numpy`, `Pillow` e
`imageio-ffmpeg` instalados:

```powershell
python scripts/build_monthly_recaps.py --work .recap-cache
# Solo un mes:
python scripts/build_monthly_recaps.py --work .recap-cache --months 2026-01
python scripts/verify_recaps.py
python scripts/prepare_web_media.py
npm run build
```

El renderizador usa las fuentes Segoe UI de Windows, conserva una caché local
para reanudar y comprueba cada MP4 decodificándolo antes de añadirlo al catálogo.
Si cambias el diseño del renderizador, incrementa `VERSION` para invalidar la
caché. Cambiar una dedicatoria en la web no vuelve a renderizar los textos fijos
del MP4; los títulos de apertura proceden del script.

## Publicación

Vite solo publica el contenido de `public/web/` y el código de la aplicación.
No necesita Python en Vercel: las copias optimizadas ya están generadas. Cuando
cambien fotos o recaps, ejecuta `prepare_web_media.py` localmente y conserva
`public/web/` y `src/data/delivery.json` en el paquete o repositorio que despliegues.

Publica el contenido completo de `dist/`, incluidos sus archivos multimedia.
Las rutas relativas permiten servirlo en una subcarpeta. Esta entrega no publica
ni sube los recuerdos a un servicio externo.

### Vercel

Configuración incluida en `vercel.json`: framework **Vite**, build **npm run build**,
directorio de salida **dist**. Para importar desde Git, usa un repositorio privado
y comprueba que incluya `public/web/` (no basta con subir únicamente `src/`). No se
necesitan variables de entorno. El ZIP de entrega contiene el código y los medios
preparados sin los originales; extráelo antes de subirlo a tu repositorio.

El proyecto contiene todos los videos y supera 100 MB: evita desplegarlo mediante
la CLI en Hobby, cuyo límite de fuentes es 100 MB. Usa la integración Git o revisa
el método y los límites de tu plan antes de subirlo. No se ha probado un despliegue
remoto ni se ha cambiado ninguna cuenta de Vercel.
Fuentes: [Git en Vercel](https://vercel.com/docs/git) y
[límites de subida](https://vercel.com/docs/limits#static-file-uploads).

Se incluyen `robots.txt`, meta robots y cabecera `X-Robots-Tag` para pedir a los
buscadores que no indexen la sorpresa. No impiden el acceso a quien tenga el enlace.
No publiques fotos que no quieras compartir. Si necesitas privacidad real, configura
protección de acceso en el alojamiento antes de enviar el enlace.

Antes de enviarlo: abre la URL publicada desde otro dispositivo, entra al perfil,
reproduce octubre con sonido, pasa al siguiente capítulo y abre la carta. Los
cambios hechos en «Personalizar» son locales: para que Elizabeth los vea, pásalos
a `src/data/anniversary.js` y vuelve a compilar/publicar.

La interfaz toma como referencia la navegación superior, filas, información de
títulos y lista personal descritas por Netflix, adaptadas a una página web:
https://www.netflix.com/tudum/articles/netflix-new-homepage-layout-user-guide
