# Project OS

Panel personal para organizar proyectos, tareas, bugs, ideas, decisiones y enlaces de GitHub Pages. Está hecho como una app web estática y puede instalarse en móvil como PWA.

## Uso

Abre `index.html` para trabajar en local. El navegador guarda los cambios en `localStorage` de ese dispositivo; Exportar e Importar permiten mover una copia entre dispositivos. El service worker guarda la interfaz para poder abrirla sin conexión después de la primera visita.

En iPhone o iPad, abre la página en Safari y usa **Compartir → Añadir a pantalla de inicio**. En Android, abre el menú del navegador y elige **Instalar aplicación**.

## Publicación

La carpeta raíz se puede publicar con GitHub Pages desde la rama `main`. El manifiesto y el service worker usan rutas relativas para funcionar bajo la URL de proyecto de GitHub Pages.

El catálogo de proyectos base se incluye en `app.js`, por lo que su contenido es público junto con el sitio. Las tareas y los cambios hechos desde la app se guardan en el navegador y no se sincronizan con un servidor.
