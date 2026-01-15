# Informe de Laboratorios - Aplicación de Sistemas Operativos

Página web para presentar los mini-laboratorios de la asignatura Aplicación de Sistemas Operativos.

## Estructura del Proyecto

```
Deber de Aplicacion de SO/
├── index.html          # Página principal
├── styles.css          # Estilos modernos
├── script.js           # Funcionalidad interactiva
└── README.md           # Este archivo
```

## Características

- Diseño moderno y profesional
- Totalmente responsive (móvil, tablet, escritorio)
- Navegación suave entre secciones
- Videos integrados de Dropbox
- Animaciones y efectos visuales
- Botón de volver arriba
- Indicador de tiempo de lectura

## Cómo Configurar los Videos de Dropbox

### Paso 1: Subir tus videos a Dropbox

1. Accede a tu cuenta de Dropbox
2. Sube los 3 videos de tus laboratorios

### Paso 2: Obtener el enlace de visualización

Para cada video:

1. Haz clic derecho en el video en Dropbox
2. Selecciona "Compartir"
3. Haz clic en "Crear enlace"
4. Copia el enlace compartido

### Paso 3: Convertir el enlace para incrustarlo

El enlace que obtienes se verá así:
```
https://www.dropbox.com/s/XXXXXXXXXX/video.mp4?dl=0
```

Necesitas modificarlo a:
```
https://www.dropbox.com/s/XXXXXXXXXX/video.mp4?raw=1
```

O usar el formato de preview:
```
https://www.dropbox.com/s/XXXXXXXXXX/preview
```

### Paso 4: Actualizar el HTML

Abre `index.html` y busca las siguientes líneas:

**Para el Laboratorio 1:**
```html
<iframe src="https://www.dropbox.com/s/VIDEO_ID_1/preview"
```

**Para el Laboratorio 2:**
```html
<iframe src="https://www.dropbox.com/s/VIDEO_ID_2/preview"
```

**Para el Laboratorio 3:**
```html
<iframe src="https://www.dropbox.com/s/VIDEO_ID_3/preview"
```

Reemplaza `VIDEO_ID_1`, `VIDEO_ID_2`, y `VIDEO_ID_3` con tus enlaces modificados.

### Ejemplo completo:

Si tu enlace original es:
```
https://www.dropbox.com/s/abc123xyz/lab1.mp4?dl=0
```

Debes poner en el HTML:
```html
<iframe src="https://www.dropbox.com/s/abc123xyz/preview"
        frameborder="0"
        allowfullscreen>
</iframe>
```

## Alternativa: Google Drive

Si prefieres usar Google Drive en lugar de Dropbox:

1. Sube el video a Google Drive
2. Haz clic derecho → "Compartir" → "Obtener enlace"
3. Cambia el permiso a "Cualquiera con el enlace"
4. Copia el ID del video (la parte entre `/d/` y `/view`)

Ejemplo de enlace de Google Drive:
```
https://drive.google.com/file/d/1ABC123XYZ/view
```

El ID sería: `1ABC123XYZ`

Luego en el HTML usa:
```html
<iframe src="https://drive.google.com/file/d/1ABC123XYZ/preview"
        frameborder="0"
        allowfullscreen>
</iframe>
```

## Cómo Abrir la Página

1. Simplemente abre el archivo `index.html` en tu navegador web
2. O haz doble clic en `index.html`

## Navegadores Recomendados

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

## Personalización

### Cambiar colores

Edita las variables CSS en `styles.css` (líneas 10-20):

```css
:root {
    --primary-color: #2563eb;      /* Color principal */
    --secondary-color: #1e40af;    /* Color secundario */
    --accent-color: #3b82f6;       /* Color de acento */
    /* ... más colores ... */
}
```

### Modificar contenido

Edita directamente el archivo `index.html` para cambiar textos, añadir o eliminar secciones.

## Funcionalidades JavaScript

- **Navegación activa**: Resalta automáticamente la sección visible
- **Scroll suave**: Navegación fluida entre secciones
- **Animaciones**: Efectos de entrada para las tarjetas
- **Botón volver arriba**: Aparece al hacer scroll
- **Tiempo de lectura**: Estimación automática por sección

## Información del Proyecto

- **Materia**: Aplicación de Sistemas Operativos
- **Docente**: Ing. Eleana Villota
- **Nivel**: 5to
- **Carrera**: Tecnologías de la Información - Ingeniería
- **Institución**: ESPE

## Soporte

Si encuentras algún problema:

1. Verifica que todos los archivos estén en la misma carpeta
2. Comprueba que los enlaces de Dropbox sean correctos
3. Asegúrate de que los videos sean públicos en Dropbox
4. Usa la consola del navegador (F12) para ver errores

## Licencia

Este proyecto es para uso académico en la ESPE.
