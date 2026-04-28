export {};
// =============================================================
// FASE 1 — SOLUCIÓN
// Lee esto solo si llevas rato bloqueado. ¡Intenta antes solo!
// =============================================================

// ---------------------------------------------------------
// SECCIÓN 1: Enums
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

// ---------------------------------------------------------
// SECCIÓN 2: Type Aliases
// ---------------------------------------------------------

type Titulo = string;
type Precio = number;
type Anio = number;
type IdItem = string | number; // union type

// ---------------------------------------------------------
// SECCIÓN 3: Variables
// ---------------------------------------------------------

const nombreJuego: Titulo = "The Witcher 3";
const precioJuego: Precio = 39.99;
const anioLanzamiento: Anio = 2015;
const disponible: boolean = true;
const plataformasDisponibles: Plataforma[] = [Plataforma.PC, Plataforma.PS5];

// ---------------------------------------------------------
// SECCIÓN 4: Funciones
// ---------------------------------------------------------

function describirVideojuego(titulo: Titulo, precio: Precio, plataforma: Plataforma): string {
  return `${titulo} | ${plataforma} | ${precio}€`;
}

function describirLibro(titulo: Titulo, autor: string, paginas: number): string {
  return `${titulo} | ${autor} | ${paginas} págs.`;
}

function esCaroParaConsola(precio: Precio, plataforma: Plataforma): boolean {
  if (plataforma === Plataforma.PS5 || plataforma === Plataforma.Xbox) {
    return precio > 60;
  }
  return precio > 50; // PC y otros
}

// ---------------------------------------------------------
// SECCIÓN 5: Pruebas
// ---------------------------------------------------------

console.log("=== FASE 1: Tipos Básicos — SOLUCIÓN ===\n");

console.log(describirVideojuego("The Witcher 3", 39.99, Plataforma.PC));
console.log(describirLibro("Dune", "Frank Herbert", 412));
console.log("¿Es caro The Witcher 3 en PS5?", esCaroParaConsola(39.99, Plataforma.PS5));
console.log("¿Es caro un juego de PC a 55€?", esCaroParaConsola(55, Plataforma.PC));

console.log("\nPlataformas de The Witcher 3:", plataformasDisponibles.join(", "));
console.log("Variable disponible:", disponible);
