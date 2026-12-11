# Guía de uso de Comando

La guía enseña a usar Comando por rol, con pantallas reales de la demostración (campaña inventada a la Gobernación del Caquetá, datos ficticios). Es material de venta y de capacitación a la vez.

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| `apps/web/src/ayuda/guia.ts` | El contenido: partes y capítulos, cada uno con su promesa, ruta en el menú, pasos, «Lo que dice la ley» y consejo. Es la única fuente: de aquí salen la página de Ayuda del panel, el PDF y, después, los guiones de los videos. |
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

Con `MAPTILER_KEY` en el `.env`, el mapa sale con el mapa real; sin ella, con el de demostración. Para ver el texto de cada pantalla mientras se escribe la guía, agregue `GUIA_TEXTOS=<carpeta>` antes del comando.

Después de las capturas, o si cambió un texto de `guia.ts`, se vuelve a armar el PDF:

```bash
npm run guia:pdf -w apps/web
```

El PDF queda en `apps/web/public/guia/comando-guia-candidato-y-gerencia.pdf` y el panel lo ofrece en Ayuda → «Descargar la guía en PDF».

La prueba `apps/web/src/ayuda/guia.test.ts` falla si un capítulo apunta a una pantalla sin captura o si su enlace a la demo no coincide.

## Reglas de la guía

- **Textos propios.** La guía de otros productos solo sirvió de referencia funcional (regla 9): ni textos, ni estructura de páginas, ni pantallas copiadas.
- **Datos ficticios siempre.** Las capturas salen de la demo; nunca de una campaña real.
- **Tono:** claro, de usted, comercial pero sin prometer lo que Comando no hace. Cada capítulo abre con una frase de valor («promesa») y cierra con «Lo que dice la ley» cuando aplica.
- **Cumplimiento a la vista:** WhatsApp solo de persona a persona, autorización antes de guardar, E-14 revisado por una persona, IA solo con agregados, consolidación privada (no oficial).

## Fases

1. Contenido de la guía del candidato y la gerencia, y capturas automáticas. *(hecha)*
2. PDF con índice navegable y página de Ayuda dentro del panel. *(hecha)*
3. Guías cortas del líder y del testigo, y tarjeta imprimible para el día E.
4. Botón «?» en cada pantalla y recorrido guiado la primera vez.
5. Videos: completo y clips cortos por capítulo, con voz generada con IA en tono comercial. Por ahora no se publican en YouTube (decisión de Mauricio del 11/12/2026).
6. Opcional: el Asesor IA responde dudas de uso a partir de la guía.
