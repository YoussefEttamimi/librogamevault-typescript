export {};
// =============================================================
// FASE 2 — Interfaces
// LibroGameVault: Sistema de inventario de videojuegos y libros
// =============================================================
//
// Instrucciones:
//   1. Lee el README.md de esta fase antes de empezar.
//   2. Los tipos del Fase 1 ya están definidos abajo para que puedas usarlos.
//   3. Completa cada sección marcada con // TODO:
// =============================================================

// ---------------------------------------------------------
// Tipos de la Fase 1 (ya listos para usar)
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

type Titulo = string;
type Precio = number;
type Anio = number;
type IdItem = string | number;

// ---------------------------------------------------------
// SECCIÓN 1: Interface base ItemInventario
// Todos los items del inventario comparten estas propiedades.
// ---------------------------------------------------------

// TODO: Crea la interface `ItemInventario` con:
//   - id: IdItem (readonly — no debe cambiar una vez creado)
//   - titulo: Titulo
//   - precio: Precio
//   - anioPublicacion: Anio
//   - disponible: boolean
//   - descripcion: string  (opcional — puede no existir)

// ---------------------------------------------------------
// SECCIÓN 2: Interface Videojuego
// Extiende ItemInventario y añade propiedades específicas.
// ---------------------------------------------------------

// TODO: Crea la interface `Videojuego` que extienda `ItemInventario` con:
//   - plataformas: Plataforma[]  (array de plataformas donde está disponible)
//   - genero: GeneroVideojuego
//   - desarrollador: string
//   - multijugador: boolean

// ---------------------------------------------------------
// SECCIÓN 3: Interface Libro
// Extiende ItemInventario y añade propiedades específicas.
// ---------------------------------------------------------

// TODO: Crea la interface `Libro` que extienda `ItemInventario` con:
//   - autor: string
//   - genero: GeneroLibro
//   - paginas: number
//   - isbn: string  (opcional)

// ---------------------------------------------------------
// SECCIÓN 4: Funciones que usan las interfaces
// ---------------------------------------------------------

// TODO: Escribe la función `mostrarResumen`
//       - Recibe un `ItemInventario`
//       - Devuelve string con: "ID | Titulo | Precio€ | Disponible: sí/no"
function mostrarResumen(item: /* TODO */ any): string {
  // TODO: implementa usando las propiedades de ItemInventario
  return "";
}

// TODO: Escribe la función `esVideojuego`
//       - Recibe un `Videojuego` o `Libro` (usa union type)
//       - Devuelve un string distinto según el tipo recibido:
//         Si es Videojuego: "Juego: [titulo] para [plataformas unidas por coma]"
//         Si es Libro:      "Libro: [titulo] de [autor]"
//       Pista: Para saber si es Videojuego, comprueba si tiene la propiedad `plataformas`
//              usando el operador `in`: "plataformas" in item
function describir(item: /* TODO: Videojuego | Libro */any): string {
  // TODO: implementa usando el operador `in` para distinguir
  return "";
}

// TODO: Escribe la función `filtrarDisponibles`
//       - Recibe: items: ItemInventario[]
//       - Devuelve: ItemInventario[]  (solo los que tienen disponible: true)
function filtrarDisponibles(items: /* TODO */ any[]): any[] {
  // TODO: usa .filter()
  return [];
}

// ---------------------------------------------------------
// SECCIÓN 5: Crea algunos objetos y prueba tus funciones
// ---------------------------------------------------------

// TODO: Crea un objeto de tipo Videojuego llamado `juego1` con:
//       id: 1, titulo: "The Witcher 3", precio: 39.99, anioPublicacion: 2015,
//       disponible: true, plataformas: [Plataforma.PC, Plataforma.PS5],
//       genero: GeneroVideojuego.RPG, desarrollador: "CD Projekt Red",
//       multijugador: false

// TODO: Crea un objeto de tipo Libro llamado `libro1` con:
//       id: "L001", titulo: "Dune", precio: 12.50, anioPublicacion: 1965,
//       disponible: true, autor: "Frank Herbert",
//       genero: GeneroLibro.CienciaFiccion, paginas: 412

console.log("=== FASE 2: Interfaces ===\n");

// Descomenta cuando hayas completado los TODOs:
// console.log(mostrarResumen(juego1));
// console.log(mostrarResumen(libro1));
// console.log(describir(juego1));
// console.log(describir(libro1));
