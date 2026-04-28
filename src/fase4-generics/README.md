# Fase 4 — Generics

## ¿Qué aprenderás?

Los **generics** (`<T>`) permiten crear funciones y clases que funcionan con **cualquier tipo**, sin perder la seguridad de tipos.

---

## Conceptos clave

### Función genérica
```typescript
// Sin generics: devuelve `any`, pierdes el tipo
function primero(array: any[]): any {
  return array[0];
}

// Con generics: TypeScript sabe qué tipo devuelve
function primero<T>(array: T[]): T {
  return array[0];
}

const num = primero([1, 2, 3]);       // TypeScript sabe que es number
const str = primero(["a", "b", "c"]); // TypeScript sabe que es string
```

### Clase genérica
```typescript
class Caja<T> {
  private contenido: T;

  constructor(item: T) {
    this.contenido = item;
  }

  obtener(): T {
    return this.contenido;
  }
}

const cajaNumero = new Caja<number>(42);
const cajaTexto = new Caja<string>("hola");
```

### Constraints (restricciones)
A veces quieres que `T` tenga ciertas propiedades:
```typescript
interface TieneNombre {
  nombre: string;
}

function saludar<T extends TieneNombre>(item: T): string {
  return `Hola, ${item.nombre}`;
}
```

---

## Tareas

Abre `ejercicio.ts` y completa todos los `// TODO:`.

1. Crea una clase genérica `Repositorio<T>` que guarde y recupere items
2. Escribe funciones genéricas para buscar y filtrar
3. Aplica constraints para que `T` deba tener un `id`
4. Usa el repositorio con `Videojuego` y con `Libro`
