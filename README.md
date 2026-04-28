# 🎮📚 LibroGameVault — Ejercicio Didáctico de TypeScript

Bienvenido a **LibroGameVault**, un sistema de inventario de videojuegos y libros diseñado para que practiques TypeScript de forma progresiva.

---

## 🎯 Objetivo

Construirás paso a paso un sistema de inventario completo, aprendiendo los conceptos de TypeScript en 5 fases. Cada fase amplía la anterior, por lo que al final tendrás un proyecto real funcionando.

---

## 📋 Fases del ejercicio

| Fase | Tema | Conceptos |
|------|------|-----------|
| 1 | Tipos básicos | `string`, `number`, `boolean`, `enum`, `type`, union types |
| 2 | Interfaces | `interface`, propiedades opcionales, `readonly`, extensión |
| 3 | Clases y POO | `class`, visibilidad, `implements`, herencia |
| 4 | Generics | `<T>`, funciones y clases genéricas, constraints |
| 5 | Tipos avanzados | `Partial`, `Pick`, `Omit`, `Record`, type guards |

---

## 🚀 Cómo empezar

### 1. Instala las dependencias

```bash
cd typescript-ejercicio
npm install
```

### 2. Trabaja en orden

Abre cada carpeta de fase y lee primero el `README.md` de esa fase. Luego trabaja en el archivo `ejercicio.ts`.

```
src/
├── fase1-tipos/
│   ├── README.md       ← Lee esto primero
│   ├── ejercicio.ts    ← Trabaja aquí
│   └── solucion.ts     ← Consulta si te bloqueas
├── fase2-interfaces/
│   └── ...
```

### 3. Verifica tu código

```bash
# Comprueba que no hay errores de tipos
npm run check

# Ejecuta una fase específica
npm run fase1
npm run fase2
# ...etc
```

---

## 💡 Consejos

- **Usa la IA como asistente, no como sustituto.** Intenta resolver cada `TODO` por tu cuenta primero. Luego pide ayuda si te bloqueas.
- **Los errores de TypeScript son tus amigos.** Si el compilador se queja, léelo despacio: te dice exactamente qué falta.
- **Consulta `solucion.ts` solo cuando estés bloqueado**, no antes de intentarlo.
- Escribe en la consola `npm run check` frecuentemente para ver si vas bien.

---

## 🛠 Comandos útiles

```bash
npm run check        # Verifica todos los tipos sin compilar
npm run build        # Compila a la carpeta dist/
npm run fase1        # Ejecuta el ejercicio de la fase 1
```
