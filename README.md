# Sabores: guía de reseñas de restaurantes

Proyecto final de **Sistemas Colaborativos** (Universidad Tecnológica de Panamá, Centro Regional de Veraguas).
Facilitador: Marvin X. González C.

## Equipo, secciones y ramas

| Integrante | Rol | Sección | Rama |
|---|---|---|---|
| Jorge Ávila | Líder | Inicio | `jorge-inicio` |
| Jorge Ávila | Líder | Restaurantes | `jorge-restaurantes` |
| Ángel Carrera | Desarrollador | Cafeterías y postres | `angel-cafeterias` |
| Daniel Álvarez | Desarrollador | Comida rápida | `daniel-comida-rapida` |
| Albis Ballesteros | Desarrollador | Recomendaciones | `albis-recomendaciones` |
| Abel Balza | Desarrollador | Calificaciones y contacto (JavaScript, menú móvil, formulario) | `abel-calificaciones` |

## Estructura

```
index.html, restaurantes.html, cafeterias.html,
comida-rapida.html, recomendaciones.html, calificaciones.html
css/estilos.css   (estilos compartidos, guía de estilo)
js/main.js        (scripts compartidos)
img/              (imágenes propias o libres de derechos)
```

## Reglas del equipo

- Nadie sube directamente a `main`: todo entra por pull request aprobado por el líder.
- Cada integrante trabaja en su rama y hace **mínimo 5 commits** propios, en al menos **dos semanas distintas**, con mensajes descriptivos (ejemplo: `Agrega tarjetas de reseñas de cafeterías`).
- Cada quien usa su propia cuenta de GitHub.
- Se aplica la guía de estilo: colores, tipografías y menú ya están en `css/estilos.css`.

## Paso a paso

### 1. El líder (Jorge) sube la estructura base, una sola vez
Crea un repositorio vacío en GitHub (por ejemplo `sabores`), agrega a los demás y al facilitador como colaboradores, y en la carpeta del proyecto ejecuta:

```
git init
git add .
git commit -m "Agrega estructura base del sitio"
git branch -M main
git remote add origin https://github.com/USUARIO/sabores.git
git push -u origin main
```

### 2. Cada integrante (la primera vez)
```
git config --global user.name "Tu Nombre"
git config --global user.email "correo-de-tu-cuenta-de-github@ejemplo.com"
git clone https://github.com/USUARIO/sabores.git
cd sabores
```

### 3. Trabajar en tu rama
```
git checkout -b tu-rama            # ejemplo: angel-cafeterias
# edita tu página
git add .
git commit -m "Mensaje descriptivo"
git push -u origin tu-rama
```
Repite `add`, `commit` y `push` cada vez que avances (varios commits pequeños, no uno solo).

### 4. Pull request
En GitHub: **Compare & pull request** sobre tu rama, describe el cambio y asigna al líder para que revise y apruebe.

### 5. Mantener tu rama al día y resolver conflictos
```
git checkout tu-rama
git pull origin main
```
Si Git avisa de un conflicto, abre el archivo, busca las marcas `<<<<<<<`, `=======` y `>>>>>>>`, deja el contenido correcto y borra las marcas. Luego:
```
git add archivo-con-conflicto
git commit -m "Resuelve conflicto en archivo-con-conflicto"
git push
```

### 6. Publicar el sitio (líder)
En GitHub: **Settings > Pages > Build and deployment**, elegir *Deploy from a branch*, rama `main` y carpeta `/ (root)`.

## Pendiente (Abel Balza)
El menú móvil (botón desplegable) y el sistema de calificación aún no están hechos. Por ahora el menú se acomoda en varias líneas en pantallas pequeñas.
