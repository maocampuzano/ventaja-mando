# Guía de uso de Comando

La guía enseña a usar Comando por rol, con pantallas reales de la demostración (campaña inventada a la Gobernación del Caquetá, datos ficticios). Es material de venta y de capacitación a la vez.

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| `apps/web/src/ayuda/guia.ts` | El contenido de la guía del candidato y la gerencia: partes y capítulos, cada uno con su promesa, su papel en la campaña, pasos, secciones (tablas y listas), «Lo que dice la ley» y consejo. |
| `apps/web/src/ayuda/guiaLider.ts` y `guiaTestigo.ts` | El contenido de las guías cortas del líder y del testigo. |
| `apps/web/src/ayuda/guias.ts` | Las tres guías juntas (título, portada, PDF, cierre) y el enlace para practicar de cada capítulo. Es la única fuente: de aquí salen la Ayuda del panel, los PDF y, después, los guiones de los videos. |
| `apps/movil/guia/capturas.spec.ts` | Recorre la app del líder y del testigo (vista web, modo demo, tamaño de celular) y guarda sus capturas como `app-*.jpg`. |
| `apps/web/guia/pantallas.ts` | Qué pantalla se fotografía, con qué rol de la demo y en qué vista. |
| `apps/web/guia/capturas.spec.ts` | El programa que recorre la demo y guarda las capturas. |
| `apps/web/guia/pdf.spec.ts` | Arma el PDF de la guía a partir de la página `?guia=imprimir` del panel. |
| `apps/web/src/ayuda/PaginaGuia.tsx` y `guia.css` | La pantalla **Ayuda** del panel (índice, búsqueda, «Practicar en la demo», descarga del PDF) y la versión para imprimir (portada, índice con enlaces, partes y capítulos). |
| `apps/web/public/guia/` | Las capturas (JPEG a doble resolución) y el PDF de la guía. El panel las sirve en su página de Ayuda. |

## Cómo actualizar las capturas

Cuando cambie una pantalla, se vuelven a tomar todas. En la carpeta del proyecto:

```bash
npm run guia:capturas -w apps/web
```

```bash
npm run guia:capturas -w apps/movil
```

Con `MAPTILER_KEY` en el `.env`, el mapa sale con el mapa real; sin ella, con el de demostración. Para ver el texto de cada pantalla mientras se escribe la guía, agregue `GUIA_TEXTOS=<carpeta>` antes del comando.

Después de las capturas, o si cambió un texto de `guia.ts`, se vuelve a armar el PDF:

```bash
npm run guia:pdf -w apps/web
```

Quedan cuatro PDF en `apps/web/public/guia/`: la guía del candidato y la gerencia, la del líder, la del testigo y la tarjeta del testigo para el día E (una página). El panel los ofrece en Ayuda: la primera con «Descargar la guía en PDF» y las otras tres en «Guías para su equipo».

La prueba `apps/web/src/ayuda/guia.test.ts` falla si un capítulo apunta a una pantalla sin captura o si su enlace a la demo no coincide.

## Reglas de la guía

- **Textos propios.** La guía de otros productos solo sirvió de referencia funcional (regla 9): ni textos, ni estructura de páginas, ni pantallas copiadas.
- **Datos ficticios siempre.** Las capturas salen de la demo; nunca de una campaña real.
- **Tono:** claro, de usted, comercial pero sin prometer lo que Comando no hace. Cada capítulo abre con una frase de valor («promesa») y cierra con «Lo que dice la ley» cuando aplica.
- **Cumplimiento a la vista:** WhatsApp solo de persona a persona, autorización antes de guardar, E-14 revisado por una persona, IA solo con agregados, consolidación privada (no oficial).

## Fases

1. Contenido de la guía del candidato y la gerencia, y capturas automáticas. *(hecha)*
2. PDF con índice navegable y página de Ayuda dentro del panel. *(hecha)*
3. Guías cortas del líder y del testigo, y tarjeta imprimible para el día E. *(hecha)*
4. Botón «?» en cada pantalla y recorrido guiado la primera vez. *(hecha)*
   - El botón «?» abre el capítulo de la pantalla en un panel lateral. Qué capítulo explica cada pantalla está en `CAPITULO_DE_VISTA` (`apps/web/src/ayuda/recorrido.ts`); si agrega una pantalla, agréguela ahí (la prueba `recorrido.test.ts` revisa que el capítulo exista).
   - El recorrido de bienvenida (seis pasos, según el rol) sale la primera vez que cada persona entra al panel en ese navegador y se repite desde Ayuda. Se recuerda en `localStorage` (`comando-recorrido`, con el identificador interno de la persona, no su correo ni su nombre). El valor `todos` lo apaga: lo usan las pruebas y las capturas.
5. Videos: completo y clips cortos por capítulo, con voz generada con IA en tono comercial. Por ahora no se publican en YouTube (decisión de Mauricio del 11/12/2026). *(hecha)*
   - Siete videos: «Comando en cinco minutos» (horizontal), cuatro clips horizontales para la gerencia y el candidato (Hoy, mapa y Asesor IA, planillas, día E) y dos verticales para el equipo en tierra (líder y testigo), con subtítulos. Los MP4 se entregan en `entregas/guia/videos/`; no van al repositorio.
   - Guiones: `videos/src/guiones.ts` (fuente) y `docs/guia/guiones-videos.md` (para leer). Voz: «Ignacio Bustamante», locutor colombiano de Magnific (ElevenLabs v4), elegida por Mauricio el 11/12/2026; una voz por escena. Música de fondo: generada en Magnific, instrumental.
   - Las voces y la música (unos 20 MB) no se suben al repositorio: están en `entregas/guia/videos/fuentes/`. Para volver a renderizar, cópielas a `videos/public/voz/` y `videos/public/musica/fondo.mp3`, y corra `npm install` y `npm run renderizar` dentro de `videos/` (necesita ffmpeg). Si cambia el texto de una escena, genere de nuevo solo esa voz con el mismo nombre de archivo.
   - Si cambian las pantallas, basta con volver a tomar las capturas (`npm run guia:capturas -w apps/web` y `-w apps/movil`) y renderizar.
6. Opcional: el Asesor IA responde dudas de uso a partir de la guía.
