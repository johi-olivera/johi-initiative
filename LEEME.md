# Sitio de campañas

Para verlo, abrí `index.html` con doble clic, o con la extensión Live Server de VSCode.

## Carpetas

```
index.html              portada con el carrusel
campana.html            la página de todas las campañas
css/  js/  fuentes/     diseño y funcionamiento
datos/
  lista.js              título del sitio y campañas del carrusel
  _guia.js              guía con todo lo que se puede cargar
  mina_phandelver.js    una campaña
  ort.js                otra campaña
img/
  sitio/                dibujos de la página (no se tocan)
  campanas/
    mina_phandelver/    se llama igual que su archivo de datos
      personajes/  npcs/  lugares/  facciones/  mapas/
    ort/
```

## Campaña nueva

1. Creá `datos/mi_campana.js` con `agregarCampana({ nombre: "Mi campaña", });`
2. Sumá `"mi_campana"` a la lista de `datos/lista.js`.
3. Creá `img/campanas/mi_campana/` con las carpetas que necesites.
4. Copiá de `datos/_guia.js` las partes que quieras cargar.

Lo que no se carga no aparece: ni el título, ni la solapa.

## Subir a Neocities

- Subí todo respetando las carpetas. `LEEME.md` no hace falta.
- Nombres de archivo en minúscula, sin espacios, tildes ni ñ.
- El plan gratis no acepta mp3 ni mp4.
- Todo lo que subas es público, incluidos los comentarios de los archivos.
