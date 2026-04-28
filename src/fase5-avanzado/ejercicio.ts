export {};
// =============================================================
// FASE 5 — Tipos Avanzados
// LibroGameVault: Sistema de inventario de videojuegos y libros
// =============================================================
//
// Instrucciones:
//   1. Lee el README.md de esta fase antes de empezar.
//   2. Los tipos base y el Repositorio genérico están listos abajo.
//   3. Completa cada sección marcada con // TODO:
// =============================================================

// ---------------------------------------------------------
// Tipos base (fases anteriores, ya listos)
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

interface TieneId { readonly id: IdItem; titulo: string; }

interface IVideojuego extends TieneId {
  precio: number;
  anioPublicacion: number;
  disponible: boolean;
  plataformas: Plataforma[];
  genero: GeneroVideojuego;
  desarrollador: string;
  multijugador: boolean;
  descripcion?: string;
}

interface ILibro extends TieneId {
  precio: number;
  anioPublicacion: number;
  disponible: boolean;
  autor: string;
  genero: GeneroLibro;
  paginas: number;
  isbn?: string;
  descripcion?: string;
}

class Repositorio<T extends TieneId> {
  private items: T[] = [];
  guardar(item: T): void {
    if (this.items.some((i) => i.id === item.id)) throw new Error(`Id ${item.id} ya existe`);
    this.items.push(item);
  }
  obtenerPorId(id: IdItem): T | undefined { return this.items.find((i) => i.id === id); }
  obtenerTodos(): T[] { return [...this.items]; }
  eliminar(id: IdItem): boolean {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }
  actualizar(id: IdItem, cambios: Partial<T>): boolean {
    const item = this.items.find((i) => i.id === id);
    if (!item) return false;
    Object.assign(item, cambios);
    return true;
  }
  contar(): number { return this.items.length; }
}

// =============================================================
// EMPIEZA AQUÍ — FASE 5
// =============================================================

// ---------------------------------------------------------
// SECCIÓN 1: Tipos derivados con Pick y Omit
// ---------------------------------------------------------

// TODO: Crea el tipo `ResumenVideojuego` usando Pick<IVideojuego, ...>
//       Debe incluir solo: id, titulo, precio, genero, disponible
type ResumenVideojuego = any; // TODO: reemplaza `any` con Pick<...>

// TODO: Crea el tipo `ResumenLibro` usando Pick<ILibro, ...>
//       Debe incluir solo: id, titulo, precio, autor, disponible
type ResumenLibro = any; // TODO

// TODO: Crea el tipo `NuevoVideojuego` usando Omit<IVideojuego, ...>
//       Excluye: id (porque se asigna automáticamente al guardar)
type NuevoVideojuego = any; // TODO: Omit<IVideojuego, "id">

// TODO: Crea el tipo `NuevoLibro` usando Omit<ILibro, "id">
type NuevoLibro = any; // TODO

// ---------------------------------------------------------
// SECCIÓN 2: Record para estadísticas
// ---------------------------------------------------------

// TODO: Escribe la función `contarPorGeneroVideojuego`
//       - Recibe: juegos: IVideojuego[]
//       - Devuelve: Record<GeneroVideojuego, number>
//         (un objeto que para cada género indica cuántos juegos hay)
//       Pista: empieza con un objeto vacío {} y usa reduce o forEach
function contarPorGeneroVideojuego(juegos: IVideojuego[]): Record<GeneroVideojuego, number> {
  // TODO: implementa
  return {} as Record<GeneroVideojuego, number>;
}

// TODO: Escribe la función `precioPromedioPorPlataforma`
//       - Recibe: juegos: IVideojuego[]
//       - Devuelve: Record<Plataforma, number>  (precio promedio por plataforma)
//       Nota: un juego puede estar en varias plataformas
function precioPromedioPorPlataforma(juegos: IVideojuego[]): Record<string, number> {
  // TODO: implementa
  // Pista: primero acumula suma y cantidad por plataforma, luego calcula el promedio
  return {};
}

// ---------------------------------------------------------
// SECCIÓN 3: Type Guards
// ---------------------------------------------------------

// TODO: Escribe la función type guard `esVideojuego`
//       - Recibe: item: IVideojuego | ILibro
//       - Devuelve: item is IVideojuego  (esto es un type guard)
//       - Lógica: comprueba si tiene la propiedad "plataformas" con `in`
function esVideojuego(item: IVideojuego | ILibro): item is IVideojuego {
  // TODO
  return false;
}

// TODO: Escribe la función type guard `esLibro`
//       - Recibe: item: IVideojuego | ILibro
//       - Devuelve: item is ILibro
function esLibro(item: IVideojuego | ILibro): item is ILibro {
  // TODO
  return false;
}

// TODO: Escribe la función `procesarItem`
//       - Recibe: item: IVideojuego | ILibro
//       - Usa los type guards para devolver un string descriptivo diferente según el tipo
//         Videojuego: "🎮 [titulo] de [desarrollador] para [plataformas]"
//         Libro:      "📚 [titulo] de [autor] ([paginas] págs.)"
function procesarItem(item: IVideojuego | ILibro): string {
  // TODO: usa esVideojuego() o esLibro() en un if/else
  return "";
}

// ---------------------------------------------------------
// SECCIÓN 4: Intersection Types
// ---------------------------------------------------------

// TODO: Define el tipo `ItemDestacado` como la intersección de IVideojuego con:
//       { destacado: boolean; razonDestacado: string }
//       Pista: usa el operador &
type ItemDestacado = any; // TODO

// TODO: Define el tipo `ItemConValoracion` que añade a cualquier TieneId:
//       { valoracion: number; totalResenas: number }
//       Pista: TieneId & { ... }
type ItemConValoracion = any; // TODO

// ---------------------------------------------------------
// SECCIÓN 5: Función con Partial para actualización segura
// ---------------------------------------------------------

// TODO: Escribe la función genérica `actualizarItem<T extends TieneId>`
//       - Recibe: repo: Repositorio<T>, id: IdItem, cambios: Partial<T>
//       - Devuelve: { exito: boolean; mensaje: string }
//       - Llama a repo.actualizar() y construye un mensaje descriptivo
function actualizarItem<T extends TieneId>(
  repo: Repositorio<T>,
  id: IdItem,
  cambios: Partial<T>,
): { exito: boolean; mensaje: string } {
  // TODO
  return { exito: false, mensaje: "" };
}

// ---------------------------------------------------------
// SECCIÓN 6: Prueba todo
// ---------------------------------------------------------

console.log("=== FASE 5: Tipos Avanzados ===\n");

const repoJuegos = new Repositorio<IVideojuego>();
const repoLibros = new Repositorio<ILibro>();

const juegosData: IVideojuego[] = [
  { id: 1, titulo: "The Witcher 3", precio: 39.99, anioPublicacion: 2015, disponible: true, plataformas: [Plataforma.PC, Plataforma.PS5], genero: GeneroVideojuego.RPG, desarrollador: "CD Projekt Red", multijugador: false },
  { id: 2, titulo: "Dark Souls III", precio: 29.99, anioPublicacion: 2016, disponible: true, plataformas: [Plataforma.PC, Plataforma.PS5, Plataforma.Xbox], genero: GeneroVideojuego.RPG, desarrollador: "FromSoftware", multijugador: true },
  { id: 3, titulo: "FIFA 24", precio: 69.99, anioPublicacion: 2023, disponible: false, plataformas: [Plataforma.PS5, Plataforma.Xbox], genero: GeneroVideojuego.Deportes, desarrollador: "EA Sports", multijugador: true },
  { id: 4, titulo: "Tetris Effect", precio: 19.99, anioPublicacion: 2018, disponible: true, plataformas: [Plataforma.PC, Plataforma.PS5], genero: GeneroVideojuego.Puzzle, desarrollador: "Enhance", multijugador: false },
];

const librosData: ILibro[] = [
  { id: "L1", titulo: "Dune", precio: 12.5, anioPublicacion: 1965, disponible: true, autor: "Frank Herbert", genero: GeneroLibro.CienciaFiccion, paginas: 412 },
  { id: "L2", titulo: "El Hobbit", precio: 9.99, anioPublicacion: 1937, disponible: true, autor: "J.R.R. Tolkien", genero: GeneroLibro.Fantasia, paginas: 310 },
];

juegosData.forEach((j) => repoJuegos.guardar(j));
librosData.forEach((l) => repoLibros.guardar(l));

// TODO: Descomenta y prueba cuando hayas completado los TODOs:

// console.log("Estadísticas por género:");
// console.log(contarPorGeneroVideojuego(repoJuegos.obtenerTodos()));

// const items: (IVideojuego | ILibro)[] = [...repoJuegos.obtenerTodos(), ...repoLibros.obtenerTodos()];
// items.forEach(item => console.log(procesarItem(item)));

// console.log(actualizarItem(repoJuegos, 1, { precio: 29.99 }));
