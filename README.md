# @wather-counter/water-counter-base

## Package info

### Package installation

Installation using NPM

```bash
npm install @wather-counter/water-counter-base
```

### Entry points & exports

- (Default entry point)
  - WaterCounterBase (Class)
- water-counter-base.js
  - water-counter-base (Custom Element)


## WaterCounterBase (Class) water-counter-base (Custom Element) 

### Extends from

LitElement (lit package)

#### Applied mixins

- Intl
    @bbva-web-components/bbva-core-intl-mixin package

### Usage

Import and extend the class:

```js
import { WaterCounterBase } from '@wather-counter/water-counter-base';

class ExampleElement extends WaterCounterBase {
  ...
}
```

Use the custom element (defined globally):

```js
import '@wather-counter/water-counter-base/water-counter-base.js';
```

```html
<water-counter-base ...>
  ...
</water-counter-base>
```

### Description

![Lit component](https://img.shields.io/badge/Lit-component-blue.svg)

This component ...

Example:

```html
  <water-counter-base></water-counter-base>
```

### Properties

- **contador**: number = 0 (attribute: contador)
- **faltante**: number = 0 (attribute: faltante)
- **meta**: number = 0 (attribute: meta)
- **premium**: boolean = false (attribute: premium)

### Events

- **water-counter-base-meta-updated**: CustomEvent

### Methods

- **actualizarFaltante**
    actualiza el faltante de vasos de agua a tomar
- **actualizarMeta** ➞ customevent
    - **event**: event
        Actualiza la meta de vasos de agua a tomar, hace el recalculo y refresca la meta, faltante y cuantos vasos lleva
- **decrementarContador**
    decrementa en 1 por cada click en el boton de decrementar, actualiza el faltante
- **disabledButtonBack**
    si la meta es 0 o el contador es menor o igual a 0, deshabilita el boton de decrementar
- **disabledButtonNext**
    si la meta es 0 o el contador es mayor o igual a la meta, deshabilita el boton de incrementar
- **disabledButtonReset**
    si la meta es 0, deshabilita el boton de resetear
- **incrementarContador**
    incrementa en 1 por cada click en el boton de incrementar, actualiza el faltante
- **isPremium**
    Si no es premium, la meta siempre será 10
- **resetContador**
    resetea el contador y la meta a 0, actualiza el faltante
