export {};
// =============================================================
// FASE 5 — SOLUCIÓN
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

// ---------------------------------------------------------
// SECCIÓN 1: Tipos derivados
// ---------------------------------------------------------

type ResumenVideojuego = Pick<IVideojuego, "id" | "titulo" | "precio" | "genero" | "disponible">;
type ResumenLibro = Pick<ILibro, "id" | "titulo" | "precio" | "autor" | "disponible">;
type NuevoVideojuego = Omit<IVideojuego, "id">;
type NuevoLibro = Omit<ILibro, "id">;

// ---------------------------------------------------------
// SECCIÓN 2: Record para estadísticas
// ---------------------------------------------------------

function contarPorGeneroVideojuego(juegos: IVideojuego[]): Record<GeneroVideojuego, number> {
  const resultado = {} as Record<GeneroVideojuego, number>;
  juegos.forEach((j) => {
    resultado[j.genero] = (resultado[j.genero] ?? 0) + 1;
  });
  return resultado;
}

function precioPromedioPorPlataforma(juegos: IVideojuego[]): Record<string, number> {
  const sumas: Record<string, { total: number; cantidad: number }> = {};
  juegos.forEach((j) => {
    j.plataformas.forEach((p) => {
      if (!sumas[p]) sumas[p] = { total: 0, cantidad: 0 };
      sumas[p].total += j.precio;
      sumas[p].cantidad += 1;
    });
  });
  const resultado: Record<string, number> = {};
  Object.entries(sumas).forEach(([plat, { total, cantidad }]) => {
    resultado[plat] = Math.round((total / cantidad) * 100) / 100;
  });
  return resultado;
}

// ---------------------------------------------------------
// SECCIÓN 3: Type Guards
// ---------------------------------------------------------

function esVideojuego(item: IVideojuego | ILibro): item is IVideojuego {
  return "plataformas" in item;
}

function esLibro(item: IVideojuego | ILibro): item is ILibro {
  return "autor" in item;
}

function procesarItem(item: IVideojuego | ILibro): string {
  if (esVideojuego(item)) {
    return `🎮 ${item.titulo} de ${item.desarrollador} para ${item.plataformas.join(", ")}`;
  }
  return `📚 ${item.titulo} de ${item.autor} (${item.paginas} págs.)`;
}

// ---------------------------------------------------------
// SECCIÓN 4: Intersection Types
// ---------------------------------------------------------

type ItemDestacado = IVideojuego & { destacado: boolean; razonDestacado: string };
type ItemConValoracion = TieneId & { valoracion: number; totalResenas: number };

// ---------------------------------------------------------
// SECCIÓN 5: Actualización con Partial
// ---------------------------------------------------------

function actualizarItem<T extends TieneId>(
  repo: Repositorio<T>,
  id: IdItem,
  cambios: Partial<T>,
): { exito: boolean; mensaje: string } {
  const exito = repo.actualizar(id, cambios);
  return {
    exito,
    mensaje: exito
      ? `Item ${id} actualizado correctamente`
      : `No se encontró el item con id ${id}`,
  };
}

// ---------------------------------------------------------
// SECCIÓN 6: Pruebas
// ---------------------------------------------------------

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

console.log("=== FASE 5: Tipos Avanzados — SOLUCIÓN ===\n");

console.log("Estadísticas por género:");
console.log(contarPorGeneroVideojuego(repoJuegos.obtenerTodos()));

console.log("\nPrecio promedio por plataforma:");
console.log(precioPromedioPorPlataforma(repoJuegos.obtenerTodos()));

console.log("\nProcesando todos los items:");
const items: (IVideojuego | ILibro)[] = [...repoJuegos.obtenerTodos(), ...repoLibros.obtenerTodos()];
items.forEach((item) => console.log(" -", procesarItem(item)));

console.log("\nActualización de precio:");
console.log(actualizarItem(repoJuegos, 1, { precio: 29.99 }));
console.log("Nuevo precio Witcher 3:", repoJuegos.obtenerPorId(1)?.precio);

// Ejemplo de ItemDestacado (intersection type)
const juegoDestacado: ItemDestacado = {
  ...juegosData[0],
  destacado: true,
  razonDestacado: "Ganador de múltiples premios GOTY",
};
console.log("\nJuego destacado:", juegoDestacado.titulo, "-", juegoDestacado.razonDestacado);
