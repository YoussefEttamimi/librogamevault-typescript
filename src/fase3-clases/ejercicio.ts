export {};
// =============================================================
// FASE 3 — Clases y POO
// LibroGameVault: Sistema de inventario de videojuegos y libros
// =============================================================
//
// Instrucciones:
//   1. Lee el README.md de esta fase antes de empezar.
//   2. Las interfaces y tipos de fases anteriores están listos abajo.
//   3. Completa cada sección marcada con // TODO:
// =============================================================

// ---------------------------------------------------------
// Tipos e interfaces de fases anteriores (ya listos)
// ---------------------------------------------------------

enum Plataforma {
  PC = "PC",
  PS5 = "PS5",
  Xbox = "Xbox",
  Switch = "Switch",
  Mobile = "Mobile",
}

enum GeneroVideojuego {
  Accion = "Accion",
  RPG = "RPG",
  Deportes = "Deportes",
  Aventura = "Aventura",
  Terror = "Terror",
  Puzzle = "Puzzle",
  Estrategia = "Estrategia",
}

enum GeneroLibro {
  Ficcion = "Ficcion",
  CienciaFiccion = "CienciaFiccion",
  Terror = "Terror",
  Historia = "Historia",
  Fantasia = "Fantasia",
  Tecnico = "Tecnico",
}

type IdItem = string | number;

interface IItem {
  readonly id: IdItem;
  titulo: string;
  precio: number;
  anioPublicacion: number;
  disponible: boolean;
  descripcion?: string;
  mostrarInfo(): string; // método que toda clase debe implementar
}

// ---------------------------------------------------------
// SECCIÓN 1: Clase base ItemInventario
// ---------------------------------------------------------

// TODO: Crea la clase `ItemInventario` que implemente `IItem`
//       Propiedades (usa modificadores de acceso adecuados):
//         - id: IdItem  (readonly, public)
//         - titulo: string  (public)
//         - precio: number  (private — solo se cambia con un método)
//         - anioPublicacion: number  (public)
//         - disponible: boolean  (public)
//         - descripcion?: string  (protected — subclases pueden usarla)
//
//       Constructor: recibe todos los campos obligatorios
//
//       Métodos:
//         - mostrarInfo(): string  → abstract o con implementación base
//         - getPrecio(): number    → devuelve el precio (getter para `private precio`)
//         - setPrecio(nuevo: number): void  → valida que sea > 0 antes de asignar
//         - toggleDisponibilidad(): void    → invierte el valor de `disponible`

class ItemInventario /* TODO: implements IItem */ {
  // TODO: declara las propiedades

  constructor(
    // TODO: parámetros del constructor
  ) {
    // TODO: asigna los valores
  }

  mostrarInfo(): string {
    // TODO: devuelve info básica: "ID: X | Titulo | PrecioE | Año"
    return "";
  }

  // TODO: añade getPrecio, setPrecio, toggleDisponibilidad
}

// ---------------------------------------------------------
// SECCIÓN 2: Clase Videojuego (extiende ItemInventario)
// ---------------------------------------------------------

// TODO: Crea la clase `Videojuego` que extienda `ItemInventario`
//       Propiedades adicionales:
//         - plataformas: Plataforma[]  (public)
//         - genero: GeneroVideojuego   (public)
//         - desarrollador: string      (public)
//         - multijugador: boolean      (public)
//
//       Constructor: llama a super() con los campos base y asigna los extra
//
//       Métodos:
//         - mostrarInfo(): string  → sobreescribe el de la clase base
//           Ejemplo: "🎮 The Witcher 3 (RPG) | PC, PS5 | CD Projekt Red | 39.99€"
//         - agregarPlataforma(p: Plataforma): void
//           → añade la plataforma si no existe ya en el array

class Videojuego extends ItemInventario {
  // TODO: propiedades adicionales

  constructor(
    // TODO: parámetros (base + extras)
  ) {
    super(/* TODO */);
    // TODO: asigna los extras
  }

  mostrarInfo(): string {
    // TODO: sobreescribe con info de videojuego
    return "";
  }

  // TODO: agregarPlataforma
}

// ---------------------------------------------------------
// SECCIÓN 3: Clase Libro (extiende ItemInventario)
// ---------------------------------------------------------

// TODO: Crea la clase `Libro` que extienda `ItemInventario`
//       Propiedades adicionales:
//         - autor: string       (public)
//         - genero: GeneroLibro (public)
//         - paginas: number     (public)
//         - isbn?: string       (public, opcional)
//
//       Métodos:
//         - mostrarInfo(): string → sobreescribe
//           Ejemplo: "📚 Dune | Frank Herbert | CienciaFiccion | 412 págs. | 12.50€"

class Libro extends ItemInventario {
  // TODO: propiedades adicionales

  constructor(
    // TODO: parámetros
  ) {
    super(/* TODO */);
    // TODO: asigna los extras
  }

  mostrarInfo(): string {
    // TODO: sobreescribe con info de libro
    return "";
  }
}

// ---------------------------------------------------------
// SECCIÓN 4: Clase Inventario
// ---------------------------------------------------------

// TODO: Crea la clase `Inventario`
//       Propiedades:
//         - items: ItemInventario[]  (private, empieza vacío)
//         - nombre: string           (public)
//
//       Métodos:
//         - agregar(item: ItemInventario): void
//           → añade el item; lanza un Error si ya existe un item con el mismo id
//         - buscarPorId(id: IdItem): ItemInventario | undefined
//         - buscarPorTitulo(titulo: string): ItemInventario[]
//           → búsqueda parcial (usa .includes())
//         - eliminar(id: IdItem): boolean
//           → elimina el item y devuelve true; devuelve false si no existe
//         - listarTodos(): void
//           → imprime en consola el resultado de mostrarInfo() de cada item
//         - contarItems(): number
//         - getItems(): ItemInventario[]  (devuelve copia: [...this.items])

class Inventario {
  // TODO: propiedades

  constructor(nombre: string) {
    // TODO
  }

  // TODO: implementa todos los métodos
}

// ---------------------------------------------------------
// SECCIÓN 5: Prueba tu inventario
// ---------------------------------------------------------

console.log("=== FASE 3: Clases ===\n");

// TODO: Crea un inventario llamado "Mi Colección"
// TODO: Crea 2 videojuegos y 2 libros y agrégalos al inventario
// TODO: Lista todos los items
// TODO: Busca un item por id
// TODO: Elimina uno y lista de nuevo
