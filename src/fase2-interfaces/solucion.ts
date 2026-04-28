export {};
// =============================================================
// FASE 2 — SOLUCIÓN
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

type Titulo = string;
type Precio = number;
type Anio = number;
type IdItem = string | number;

// ---------------------------------------------------------
// SECCIÓN 1: Interface base
// ---------------------------------------------------------

interface ItemInventario {
  readonly id: IdItem;
  titulo: Titulo;
  precio: Precio;
  anioPublicacion: Anio;
  disponible: boolean;
  descripcion?: string;
}

// ---------------------------------------------------------
// SECCIÓN 2: Videojuego
// ---------------------------------------------------------

interface Videojuego extends ItemInventario {
  plataformas: Plataforma[];
  genero: GeneroVideojuego;
  desarrollador: string;
  multijugador: boolean;
}

// ---------------------------------------------------------
// SECCIÓN 3: Libro
// ---------------------------------------------------------

interface Libro extends ItemInventario {
  autor: string;
  genero: GeneroLibro;
  paginas: number;
  isbn?: string;
}

// ---------------------------------------------------------
// SECCIÓN 4: Funciones
// ---------------------------------------------------------

function mostrarResumen(item: ItemInventario): string {
  const estado = item.disponible ? "sí" : "no";
  return `${item.id} | ${item.titulo} | ${item.precio}€ | Disponible: ${estado}`;
}

function describir(item: Videojuego | Libro): string {
  if ("plataformas" in item) {
    return `Juego: ${item.titulo} para ${item.plataformas.join(", ")}`;
  }
  return `Libro: ${item.titulo} de ${item.autor}`;
}

function filtrarDisponibles(items: ItemInventario[]): ItemInventario[] {
  return items.filter((item) => item.disponible);
}

// ---------------------------------------------------------
// SECCIÓN 5: Objetos de prueba
// ---------------------------------------------------------

const juego1: Videojuego = {
  id: 1,
  titulo: "The Witcher 3",
  precio: 39.99,
  anioPublicacion: 2015,
  disponible: true,
  plataformas: [Plataforma.PC, Plataforma.PS5],
  genero: GeneroVideojuego.RPG,
  desarrollador: "CD Projekt Red",
  multijugador: false,
};

const libro1: Libro = {
  id: "L001",
  titulo: "Dune",
  precio: 12.5,
  anioPublicacion: 1965,
  disponible: true,
  autor: "Frank Herbert",
  genero: GeneroLibro.CienciaFiccion,
  paginas: 412,
};

const juego2: Videojuego = {
  id: 2,
  titulo: "FIFA 24",
  precio: 69.99,
  anioPublicacion: 2023,
  disponible: false,
  plataformas: [Plataforma.PS5, Plataforma.Xbox],
  genero: GeneroVideojuego.Deportes,
  desarrollador: "EA Sports",
  multijugador: true,
};

console.log("=== FASE 2: Interfaces — SOLUCIÓN ===\n");

console.log(mostrarResumen(juego1));
console.log(mostrarResumen(libro1));
console.log(describir(juego1));
console.log(describir(libro1));

console.log("\nItems disponibles:");
filtrarDisponibles([juego1, libro1, juego2]).forEach((i) => console.log(" -", i.titulo));
