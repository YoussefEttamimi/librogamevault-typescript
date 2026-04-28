# Fase 3 — Clases y POO

## ¿Qué aprenderás?

Las **clases** en TypeScript son planos para crear objetos. Puedes controlar qué propiedades son visibles desde fuera y añadir comportamiento (métodos).

---

## Conceptos clave

### Clase básica
```typescript
class Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  hablar(): string {
    return `${this.nombre} hace un sonido`;
  }
}
```

### Modificadores de acceso
```typescript
class Cuenta {
  public titular: string;      // visible desde cualquier sitio
  private saldo: number;       // solo visible dentro de la clase
  protected tipo: string;      // visible en la clase y sus subclases

  constructor(titular: string, saldo: number) {
    this.titular = titular;
    this.saldo = saldo;
    this.tipo = "básica";
  }
}
```

### Herencia
```typescript
class Gato extends Animal {
  constructor(nombre: string) {
    super(nombre);  // llama al constructor del padre
  }

  hablar(): string {
    return `${this.nombre} dice: Miau`;
  }
}
```

### Implements (implementar una interface)
```typescript
interface Volador {
  volar(): void;
}

class Pajaro extends Animal implements Volador {
  volar(): void {
    console.log(`${this.nombre} está volando`);
  }
}
```

---

## Tareas

Abre `ejercicio.ts` y completa todos los `// TODO:`.

1. Crea la clase `ItemInventario` base
2. Crea clases `Videojuego` y `Libro` que extienden la base
3. Crea la clase `Inventario` que gestiona los items (agregar, buscar, eliminar, listar)
4. Implementa el método `mostrarInfo()` en cada clase
