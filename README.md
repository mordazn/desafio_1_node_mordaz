# Desafío Veterinaria – Node.js (CLI)

## Descripción
Este proyecto corresponde al **Desafío Veterinaria** y tiene como objetivo aplicar conceptos base de **Node.js**, incluyendo:

- Ejecución de scripts con **Node desde la terminal**
- Manejo del **File System (fs)** para lectura/escritura
- Uso de **módulos** (`require` / `module.exports`)
- Lectura de **argumentos por línea de comando** (`process.argv`)
- Persistencia de datos en un archivo **JSON** (`citas.json`)

La aplicación permite **registrar citas veterinarias** y **leer/listar** todas las citas registradas.

---

## Estructura del proyecto
```text
veterinaria-js/
├─ index.js
├─ operaciones.js
└─ citas.json
```

---

## Descripción de archivos

### `citas.json`
Archivo que almacena las citas veterinarias en formato JSON.

- Según el enunciado, debe iniciar como un arreglo vacío:
```json
[]
```

- Cada cita se guarda como un objeto con:
  - `nombre`, `edad`, `animal`, `color`, `enfermedad`, `fecha` (ISO)

---

### `operaciones.js`
Contiene la lógica de persistencia usando **fs/promises** (asíncrono).

Funciones implementadas:

- **agregarCita(cita)**
  - Lee las citas desde `citas.json`
  - Agrega la nueva cita al arreglo
  - Escribe el archivo actualizado

- **listarCitas()**
  - Lee y retorna el arreglo de citas desde `citas.json`

Notas:
- Si `citas.json` no existe, retorna `[]` (manejo de `ENOENT`).

Este archivo exporta:
- `agregarCita`
- `listarCitas`

---

### `index.js`
Archivo principal del programa (entrypoint).

Responsabilidades:
- Capturar argumentos usando `process.argv`
- Determinar la operación a ejecutar:
  - `registrar`
  - `leer` (alias: `listar`)
- Validar parámetros obligatorios en `registrar`
- Construir la cita y añadir `fecha` en formato ISO
- Imprimir resultados por consola

---

## Uso de la aplicación

### 1) Registrar una cita
Desde la terminal, en la carpeta del proyecto:

```bash
node index.js registrar Benito "2 años" perro blanco vomitos
```

**Orden de los argumentos:**
1. Operación: `registrar`
2. Nombre del animal
3. Edad
4. Tipo/Animal (en el código se guarda como `animal`)
5. Color
6. Enfermedad

Ejemplo de salida:
```text
Cita registrada: {
  nombre: 'Benito',
  edad: '2 años',
  animal: 'perro',
  color: 'blanco',
  enfermedad: 'vomitos',
  fecha: '2026-01-14T23:51:35.086Z'
}
```

> Si un argumento contiene espacios, usar comillas (por ejemplo `"2 años"`).

---

### 2) Leer / listar citas registradas
```bash
node index.js leer
```

Alias:
```bash
node index.js listar
```

Ejemplo de salida:
```text
Citas registradas:
1. Benito (perro) - vomitos
2. Julieta (perro) - moquillo
```

---

## Validaciones implementadas
- Si faltan datos en `registrar`, muestra el uso correcto:
  - `Uso: node index.js registrar <nombre> <edad> <animal> <color> <enfermedad>`
- Si no hay citas registradas, informa:
  - `No hay citas registradas.`
- Si el comando no es válido, muestra comandos disponibles.

---

## Checklist de cumplimiento del desafío
- [x] Uso de Node.js desde la terminal
- [x] Uso de `process.argv`
- [x] Lectura de archivos con File System (`fs/promises`)
- [x] Escritura de archivos con File System (`fs/promises`)
- [x] Uso de módulos (`require` / `module.exports`)
- [x] Persistencia de datos en archivo JSON
- [x] Estructura solicitada por el enunciado (`index.js`, `operaciones.js`, `citas.json`)

---

## Autor
**Manuel Ordaz**

Desafío desarrollado como parte del aprendizaje de JavaScript y Node.js.
