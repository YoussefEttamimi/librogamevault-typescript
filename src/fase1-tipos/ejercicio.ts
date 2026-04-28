export {};
// =============================================================
// FASE 1 — Tipos Básicos y Type Aliases
// LibroGameVault: Sistema de inventario de videojuegos y libros
// =============================================================
//
// Instrucciones:
//   1. Lee el README.md de esta fase antes de empezar.
//   2. Completa cada sección marcada con // TODO:
//   3. Ejecuta: npm run fase1   para ver los resultados
//   4. Ejecuta: npm run check   para verificar los tipos
// =============================================================

// ---------------------------------------------------------
// SECCIÓN 1: Enum de Plataformas
// Un enum define un conjunto fijo de valores con nombre.
// ---------------------------------------------------------

// TODO: Crea un enum llamado `Plataforma` con los valores:
//       PC, PS5, Xbox, Switch, Mobile
//       Usa strings como valores: PC = "PC", PS5 = "PS5", etc.

// TODO: Crea un enum llamado `GeneroVideojuego` con:
//       Accion, RPG, Deportes, Aventura, Terror, Puzzle, Estrategia

// TODO: Crea un enum llamado `GeneroLibro` con:
//       Ficcion, CienciaFiccion, Terror, Historia, Fantasia, Tecnico

// ---------------------------------------------------------
// SECCIÓN 2: Type Aliases
// ---------------------------------------------------------

// TODO: Crea un type alias `Titulo` que sea string
// TODO: Crea un type alias `Precio` que sea number
// TODO: Crea un type alias `Anio` que sea number
// TODO: Crea un type alias `IdItem` que pueda ser string O number  (union type)

// ---------------------------------------------------------
// SECCIÓN 3: Variables con tipos explícitos
// ---------------------------------------------------------

// TODO: Declara una variable `nombreJuego` de tipo `Titulo` con valor "The Witcher 3"
// TODO: Declara una variable `precioJuego` de tipo `Precio` con valor 39.99
// TODO: Declara una variable `anioLanzamiento` de tipo `Anio` con valor 2015
// TODO: Declara una variable `disponible` de tipo boolean con valor true
// TODO: Declara un array `plataformasDisponibles` de tipo `Plataforma[]`
//       con los valores: Plataforma.PC, Plataforma.PS5

// ---------------------------------------------------------
// SECCIÓN 4: Funciones tipadas
// ---------------------------------------------------------

// TODO: Completa la función `describirVideojuego`
//       - Recibe: titulo (Titulo), precio (Precio), plataforma (Plataforma)
//       - Devuelve: string
//       - Ejemplo de salida: "The Witcher 3 | PC | 39.99€"
function describirVideojuego(/* TODO: añade los parámetros tipados */): string {
  // TODO: devuelve el string formateado
  return "";
}

// TODO: Completa la función `describirLibro`
//       - Recibe: titulo (Titulo), autor (string), paginas (number)
//       - Devuelve: string
//       - Ejemplo de salida: "Dune | Frank Herbert | 412 págs."
function describirLibro(/* TODO: añade los parámetros tipados */): string {
  // TODO: devuelve el string formateado
  return "";
}

// TODO: Escribe la función `esCaroParaConsola`
//       - Recibe: precio (Precio), plataforma (Plataforma)
//       - Devuelve: boolean
//       - Lógica: un juego de consola (PS5 o Xbox) es "caro" si cuesta más de 60€
//                 un juego de PC es "caro" si cuesta más de 50€
// TODO: reemplaza `number` y `string` por tus tipos `Precio` y `Plataforma` cuando los hayas definido
function esCaroParaConsola(precio: number, plataforma: string): boolean {
  // TODO: implementa la lógica
  return false;
}

// ---------------------------------------------------------
// SECCIÓN 5: Prueba tu código (no modificar)
// ---------------------------------------------------------

console.log("=== FASE 1: Tipos Básicos ===\n");

// Estas líneas deben funcionar sin errores cuando completes los TODOs:
// console.log(describirVideojuego("The Witcher 3", 39.99, Plataforma.PC));
// console.log(describirLibro("Dune", "Frank Herbert", 412));
// console.log("¿Es caro The Witcher 3 en PS5?", esCaroParaConsola(39.99, Plataforma.PS5));
// console.log("¿Es caro un juego de PC a 55€?", esCaroParaConsola(55, Plataforma.PC));
