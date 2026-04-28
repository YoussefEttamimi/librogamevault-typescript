export {};
// =============================================================
// FASE 4 — SOLUCIÓN
// =============================================================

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

interface TieneId {
  readonly id: IdItem;
  titulo: string;
}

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
// SECCIÓN 1: Funciones genéricas
// ---------------------------------------------------------

function buscarPorId<T extends TieneId>(items: T[], id: IdItem): T | undefined {
  return items.find((i) => i.id === id);
}

function filtrar<T>(items: T[], predicado: (item: T) => boolean): T[] {
  return items.filter(predicado);
}

function primero<T>(items: T[]): T | undefined {
  return items[0];
}

// ---------------------------------------------------------
// SECCIÓN 2: Clase genérica Repositorio
// ---------------------------------------------------------

class Repositorio<T extends TieneId> {
  private items: T[] = [];

  guardar(item: T): void {
    if (this.items.some((i) => i.id === item.id)) {
      throw new Error(`Ya existe un item con id ${item.id}`);
    }
    this.items.push(item);
  }

  obtenerPorId(id: IdItem): T | undefined {
    return this.items.find((i) => i.id === id);
  }

  obtenerTodos(): T[] {
    return [...this.items];
  }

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

  contar(): number {
    return this.items.length;
  }
}

// ---------------------------------------------------------
// SECCIÓN 3: Función con múltiples tipos genéricos
// ---------------------------------------------------------

function agruparPorCampo<T, K extends keyof T>(items: T[], campo: K): Map<T[K], T[]> {
  const mapa = new Map<T[K], T[]>();
  items.forEach((item) => {
    const clave = item[campo];
    if (!mapa.has(clave)) {
      mapa.set(clave, []);
    }
    mapa.get(clave)!.push(item);
  });
  return mapa;
}

// ---------------------------------------------------------
// SECCIÓN 4: Pruebas
// ---------------------------------------------------------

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

juegos.forEach((j) => repoJuegos.guardar(j));

const libros: ILibro[] = [
  { id: "L1", titulo: "Dune", precio: 12.5, anioPublicacion: 1965, disponible: true, autor: "Frank Herbert", genero: GeneroLibro.CienciaFiccion, paginas: 412 },
  { id: "L2", titulo: "El Hobbit", precio: 9.99, anioPublicacion: 1937, disponible: true, autor: "J.R.R. Tolkien", genero: GeneroLibro.Fantasia, paginas: 310 },
];
libros.forEach((l) => repoLibros.guardar(l));

console.log("=== FASE 4: Generics — SOLUCIÓN ===\n");

console.log("Buscar juego id=2:", buscarPorId(repoJuegos.obtenerTodos(), 2)?.titulo);
console.log("Juegos disponibles:", filtrar(repoJuegos.obtenerTodos(), (j) => j.disponible).map((j) => j.titulo));
console.log("Primer libro:", primero(repoLibros.obtenerTodos())?.titulo);

const porGenero = agruparPorCampo(repoJuegos.obtenerTodos(), "genero");
console.log("\nJuegos agrupados por género:");
porGenero.forEach((items, genero) => {
  console.log(` ${genero}: ${items.map((j) => j.titulo).join(", ")}`);
});

repoLibros.actualizar("L1", { precio: 10.99 });
console.log("\nPrecio de Dune tras actualizar:", repoLibros.obtenerPorId("L1")?.precio);
