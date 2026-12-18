# Plantilla de módulo de Argos

Repositorio plantilla para crear un módulo de Argos Core con interfaz Angular y backend sidecar en Rust. Pulsa **Use this template** en GitHub o ejecuta:

```sh
gh repo create ronal-xavi/argos-modulo-<nombre> --public --template ronal-xavi/argos-modulo-plantilla --clone
```

## Después de crear el repositorio

Sustituye los nombres de la plantilla por los del módulo nuevo en todos los archivos:

| Busca | Sustituye por | Ejemplo |
| --- | --- | --- |
| `argos.plantilla` | id del módulo | `argos.notas` |
| `argos-plantilla` | id con guion: elemento y binario | `argos-notas` |
| `Plantilla` | título | `Notas` |
| `plantilla` | nombre corto (entrada de la barra lateral) | `notas` |

También puedes generar el módulo directamente con el CLI del SDK, que hace las sustituciones por ti:

```sh
npx --package=https://github.com/ronal-xavi/argos-sdk/releases/download/v2.0.0/argos-sdk-2.0.0.tgz \
  argos nuevo sidecar argos.notas argos-modulo-notas
```

Si el módulo no necesita backend, usa `argos nuevo ui`. Para un backend Wasm sin interfaz propia, usa `argos nuevo wasm`.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `argos.json` | Manifiesto: identidad, interfaz, backend, contribuciones y permisos |
| `ui/` | Interfaz Angular compilada como elemento personalizado |
| `backend/` | Sidecar en Rust que Core lanza al abrir el módulo |
| `recursos/` | Icono del módulo |
| `doc/` | Documentación adicional, opcional |
| `.github/workflows/publicar.yml` | Publica el `.argos` firmado al crear un tag `vX.Y.Z` |

## Compilar, probar y publicar

```sh
npm install
npm run preparar     # dependencias de ui/
npm run build        # interfaz y sidecar
npm run entorno      # http://localhost:4400 con los estilos de Core
npm run empaquetar   # dist/<id>-<versión>-aarch64-apple-darwin.argos firmado
```

Para publicar desde GitHub Actions, añade la clave del editor como secreto del repositorio:

```sh
gh secret set ARGOS_EDITOR_PEM < ~/.config/argos-sdk/editor.pem
```

Después sube la versión en `argos.json`, crea el tag `v<versión>` y añade la ficha del módulo a `argos-catalogo`. La [documentación del SDK](https://github.com/ronal-xavi/argos-sdk/tree/main/doc) describe el manifiesto, la interfaz y el protocolo del sidecar.
