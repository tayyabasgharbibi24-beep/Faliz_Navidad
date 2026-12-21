# Feliz Navidad — Experiencia Web Editorial 3D Interactiva

Una experiencia web cinematográfica de **Scrollytelling navideño** construida exclusivamente con **HTML5**, **CSS3 puro** (perspectiva y volúmenes 3D), **JavaScript Vanilla (ES6+)**, **Web Audio API** y **Bootstrap 5** (CDN para rejilla y diseño responsivo).

---

## Estructura del proyecto

```text
WEB_NAVIDAD_TAB/
├── index.html          # Estructura semántica, SVG de la aldea, árbol 3D, Santa con 6 renos y tarjeta
├── css/
│   └── styles.css      # Dirección de arte, cielo, nubes, luna, hoguera, columpio, cruz 3D y responsive
├── js/
│   ├── card-config.js  # Archivo dedicado para configurar el nombre y textos de la tarjeta
│   └── main.js         # Motor 60fps (rAF + lerp), música Web Audio, Canvas y scratch card
└── README.md           # Documentación completa y guía de personalización
```

---

## Cómo cambiar el nombre en la tarjeta (`js/card-config.js`)

Ya no necesitas editar `index.html`. Abre **`js/card-config.js`** y cambia `recipientName` (actualmente configurado como `"Leyre"`):

```js
window.CARD_CONFIG = {
  recipientPrefix: "Para",
  recipientName: "Leyre",
  headline: "Merry Christmas",
  subtitle: "Feliz Navidad",
  accentColor: "#8B1E24",
  nameColor: "#0F291E"
};
```

- Al guardar `js/card-config.js`, el nombre aparece automáticamente en el interior de la tarjeta al rascarla (`PARA: LEYRE`).
- Si dejas `recipientName: ""`, la línea del destinatario se oculta automáticamente.
- También puedes sobrescribirlo desde la URL usando `?para=Nombre` (por ejemplo `index.html?para=Carlos`).

---

## Escenas y detalles incluidos

1. **Cielo nocturno realista**: Luna brillante con cráteres y halo cálido, nubes suaves en movimiento, estrellas titilantes, nieve con paralaje y rayos celestiales.
2. **Aldea invernal completa**:
   - **10 casas iluminadas** en total (2 casas principales en primer plano + 8 casas nevadas en las colinas) con chimeneas humeantes, pinos y personas/niños junto a cada casa.
   - **Hoguera encendida** con chispas animadas y personas calentándose las manos alrededor.
   - **Columpio nevado** con niño balanceándose, niños jugando con bolas de nieve junto al muñeco de nieve y caminantes por el pueblo.
3. **Escena 1 — Árbol de Navidad 3D**: Árbol con profundidad 3D, **regalos en la base**, y adornos progresivos al hacer scroll que incluyen esferas, luces cálidas, **calcetines navideños (mozas)**, **mini regalos entre las ramas** y la estrella superior.
4. **Escena 2 — Santa Claus con 6 renos**: Santa Claus vuela suavemente en trayectoria curva con un tiro de **6 renos** dejando polvo dorado y entregando el regalo central.
5. **Escena 3 y 4 — Apertura y Tarjeta Rasca-y-Gana**: Caja con lazo animado, tarjeta crema texturizada, capa dorada para rascar (>50%) revelando **`PARA: LEYRE`** + **`Merry Christmas`** / **`Feliz Navidad`** y botón **`Cerrar`**.
6. **Escena 5 — Cruz 3D con Jesucristo y `"Feliz Navidad"` en 3D**: Fuegos artificiales en el cielo, descenso de la cruz de madera en CSS 3D con Jesucristo (limpia, sin texto encima), texto **`Feliz Navidad`** en 3D debajo y botón **`← Volver`** en la esquina superior izquierda.

---

## Ejecución local

```bash
npx serve .
```

Abre `http://127.0.0.1:4173/` en tu navegador.

**Autor:** Developed by Tayyab Asghar Bibi
