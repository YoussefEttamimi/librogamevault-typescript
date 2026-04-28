export {};
// =============================================================
// FASE 4 — Generics
// LibroGameVault: Sistema de inventario de videojuegos y libros
// =============================================================
//
// Instrucciones:
//   1. Lee el README.md de esta fase antes de empezar.
//   2. Las clases de fases anteriores están disponibles abajo.
//   3. Completa cada sección marcada con // TODO:
// =============================================================

// ---------------------------------------------------------
// Tipos e interfaces base (fases anteriores, ya listos)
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

// Interface con id: necesaria para el constraint de generics
interface TieneId {
  readonly id: IdItem;
  titulo: string;
}

// Versiones simplificadas como interfaces (más fáciles de instanciar en esta fase)
interface IVideojuego extends TieneId {
  precio: number;
  anioPublicacion: number;
  disponible: boolean;
  plataformas: Plataforma[];
  genero: GeneroVideojuego;
  desarrollador: string;
  multijugador: boolean;
}

interface ILibro extends TieneId {
  precio: number;
  anioPublicacion: number;
  disponible: boolean;
  autor: string;
  genero: GeneroLibro;
  paginas: number;
  isbn?: string;
}

// ---------------------------------------------------------
// SECCIÓN 1: Función genérica `buscarPorId`
// ---------------------------------------------------------

// TODO: Escribe la función genérica `buscarPorId<T extends TieneId>`
//       - Recibe: items: T[], id: IdItem
//       - Devuelve: T | undefined
//       - Nota: el constraint `T extends TieneId` garantiza que T tiene `.id`
// TODO: reemplaza `T` por `T extends TieneId` para añadir el constraint
function buscarPorId<T>(items: any[], id: IdItem): any {
  // TODO: implementa con .find()
  return undefined;
}

// TODO: Escribe la función genérica `filtrar<T>`
//       - Recibe: items: T[], predicado: (item: T) => boolean
//       - Devuelve: T[]
//       - Es un wrapper genérico sobre .filter()
function filtrar<T>(items: any[], predicado: any): any[] {
  // TODO
  return [];
}

// TODO: Escribe la función genérica `primero<T>`
//       - Recibe: items: T[]
//       - Devuelve: T | undefined (el primer elemento o undefined si está vacío)
function primero<T>(items: any[]): any {
  // TODO
  return undefined;
}

// ---------------------------------------------------------
// SECCIÓN 2: Clase genérica `Repositorio<T>`
// ---------------------------------------------------------

// TODO: Crea la clase genérica `Repositorio<T extends TieneId>`
//       Propiedades:
//         - private items: T[]  (empieza vacío)
//
//       Métodos:
//         - guardar(item: T): void
//           → añade el item; lanza Error si ya existe el id
//         - obtenerPorId(id: IdItem): T | undefined
//         - obtenerTodos(): T[]  (devuelve copia)
//         - eliminar(id: IdItem): boolean
//         - actualizar(id: IdItem, cambios: Partial<T>): boolean
//           → busca el item por id, aplica los cambios con Object.assign, devuelve true/false
//         - contar(): number

// TODO: reemplaza `T` por `T extends TieneId` para añadir el constraint
class Repositorio<T> {
  private items: any[] = [];

  guardar(item: any): void {
    // TODO
  }

  obtenerPorId(id: IdItem): any {
    // TODO
    return undefined;
  }

  obtenerTodos(): any[] {
    // TODO
    return [];
  }

  eliminar(id: IdItem): boolean {
    // TODO
    return false;
  }

  actualizar(id: IdItem, cambios: any): boolean {
    // TODO: usa Object.assign(item, cambios) para aplicar cambios parciales
    return false;
  }

  contar(): number {
    // TODO
    return 0;
  }
}

// ---------------------------------------------------------
// SECCIÓN 3: Función genérica con múltiples tipos
// ---------------------------------------------------------

// TODO: Escribe la función `agruparPorCampo<T, K extends keyof T>`
//       - Recibe: items: T[], campo: K
//       - Devuelve: Map<T[K], T[]>
//       - Agrupa los items según el valor de un campo dado
//       Ejemplo: agruparPorCampo(videojuegos, "genero")
//                → Map { "RPG" => [...], "Accion" => [...] }
// TODO: reemplaza `T, K` por `T, K extends keyof T` para el constraint correcto
function agruparPorCampo<T, K>(items: any[], campo: any): any {
  const mapa = new Map();
  // TODO: implementa usando forEach y el campo dado
  return mapa;
}

// ---------------------------------------------------------
// SECCIÓN 4: Prueba tus generics
// ---------------------------------------------------------

console.log("=== FASE 4: Generics ===\n");

const repoJuegos = new Repositorio<IVideojuego>();
const repoLibros = new Repositorio<ILibro>();

const juegos: IVideojuego[] = [
  {
    id: 1, titulo: "The Witcher 3", precio: 39.99, anioPublicacion: 2015, disponible: true,
    plataformas: [Plataforma.PC, Plataforma.PS5], genero: GeneroVideojuego.RPG,
    desarrollador: "CD Projekt Red", multijugador: false,
  },
  {
    id: 2, titulo: "Dark Souls III", precio: 29.99, anioPublicacion: 2016, disponible: true,
    plataformas: [Plataforma.PC, Plataforma.PS5, Plataforma.Xbox], genero: GeneroVideojuego.RPG,
    desarrollador: "FromSoftware", multijugador: true,
  },
  {
    id: 3, titulo: "FIFA 24", precio: 69.99, anioPublicacion: 2023, disponible: false,
    plataformas: [Plataforma.PS5, Plataforma.Xbox], genero: GeneroVideojuego.Deportes,
    desarrollador: "EA Sports", multijugador: true,
  },
];

// TODO: guarda todos los juegos en repoJuegos usando .guardar()
// TODO: busca el juego con id=2 usando buscarPorId
// TODO: filtra los juegos disponibles con la función `filtrar`
// TODO: agrupa los juegos por genero con `agruparPorCampo`

// TODO: guarda 2 libros en repoLibros (invéntatelos)
// TODO: actualiza el precio del primer libro con .actualizar()
