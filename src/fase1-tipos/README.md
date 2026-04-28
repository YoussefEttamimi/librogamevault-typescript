# Fase 1 — Tipos Básicos y Type Aliases

## ¿Qué aprenderás?

En TypeScript, cada variable tiene un **tipo**. A diferencia de JavaScript, el compilador te avisa si usas un valor del tipo incorrecto.

---

## Conceptos clave

### Tipos primitivos
```typescript
let nombre: string = "Mario";
let puntuacion: number = 9.5;
let disponible: boolean = true;
```

### Arrays
```typescript
let plataformas: string[] = ["PS5", "PC", "Switch"];
let precios: number[] = [59.99, 49.99];
```

### Type Alias
Crea un nombre personalizado para un tipo:
```typescript
type Genero = string;       // alias simple
type Puntuacion = number;   // más descriptivo
```

### Union Types
Una variable puede ser de más de un tipo:
```typescript
type IdItem = string | number;  // puede ser "abc" o 123
```

### Enum
Un conjunto fijo de valores con nombre:
```typescript
enum Plataforma {
  PC = "PC",
  PS5 = "PS5",
  Xbox = "Xbox",
  Switch = "Switch",
}

let miPlataforma: Plataforma = Plataforma.PS5;
```

---

## Tareas

Abre `ejercicio.ts` y completa todos los `// TODO:`.

1. Declara los tipos básicos del inventario
2. Crea el enum `Plataforma` y `GeneroLibro`
3. Crea type aliases para mayor claridad
4. Escribe una función tipada `describir` para cada item
