# Fase 5 — Tipos Avanzados

## ¿Qué aprenderás?

TypeScript incluye **Utility Types** muy potentes para transformar tipos existentes, y mecanismos para hacer el código más expresivo y seguro.

---

## Conceptos clave

### Partial\<T\>
Hace todas las propiedades opcionales (útil para actualizaciones parciales):
```typescript
interface Usuario { nombre: string; edad: number; }

function actualizar(cambios: Partial<Usuario>) {
  // cambios puede tener solo nombre, solo edad, o ambos
}
```

### Pick\<T, K\>
Selecciona solo algunas propiedades:
```typescript
type ResumenLibro = Pick<Libro, "titulo" | "autor">;
```

### Omit\<T, K\>
Excluye algunas propiedades:
```typescript
type LibroSinId = Omit<Libro, "id">;
```

### Record\<K, V\>
Crea un objeto con claves y valores tipados:
```typescript
type StockPorGenero = Record<string, number>;
const stock: StockPorGenero = { "Acción": 15, "RPG": 8 };
```

### Type Guards
Función que **comprueba en runtime** de qué tipo es un valor:
```typescript
function esVideojuego(item: Videojuego | Libro): item is Videojuego {
  return (item as Videojuego).plataforma !== undefined;
}
```

### Intersection Types
Combina varios tipos en uno:
```typescript
type ItemDestacado = Videojuego & { destacado: boolean };
```

---

## Tareas

Abre `ejercicio.ts` y completa todos los `// TODO:`.

1. Crea una función `actualizarItem` usando `Partial<T>`
2. Define tipos derivados con `Pick` y `Omit` para vistas reducidas
3. Usa `Record` para calcular estadísticas del inventario
4. Escribe type guards para distinguir `Videojuego` de `Libro`
5. Crea un tipo `ItemDestacado` usando intersection
