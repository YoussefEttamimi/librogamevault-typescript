# Fase 2 — Interfaces

## ¿Qué aprenderás?

Las **interfaces** en TypeScript definen la "forma" que debe tener un objeto: qué propiedades tiene y de qué tipo son.

---

## Conceptos clave

### Interface básica
```typescript
interface Persona {
  nombre: string;
  edad: number;
}

const usuario: Persona = { nombre: "Ana", edad: 25 };
```

### Propiedades opcionales (`?`)
```typescript
interface Producto {
  nombre: string;
  descripcion?: string;  // puede estar o no
}
```

### Propiedades de solo lectura (`readonly`)
```typescript
interface Elemento {
  readonly id: number;  // no se puede cambiar después de crear el objeto
  nombre: string;
}
```

### Extender interfaces
```typescript
interface Animal {
  nombre: string;
}

interface Perro extends Animal {
  raza: string;
}
```

### Interface vs Type Alias
Usa `interface` cuando definas la forma de un objeto complejo.
Usa `type` para unions, aliases simples o tipos complejos.

---

## Tareas

Abre `ejercicio.ts` y completa todos los `// TODO:`.

1. Define la interface `Videojuego` con sus propiedades
2. Define la interface `Libro` con sus propiedades
3. Crea una interface base `ItemInventario` y extiéndela en ambas
4. Escribe funciones que reciban estas interfaces como parámetros
