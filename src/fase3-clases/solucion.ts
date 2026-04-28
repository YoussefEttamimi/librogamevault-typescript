export {};
// =============================================================
// FASE 3 — SOLUCIÓN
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

// Fix: remove `precio` from the interface (it's private in the class, accessed via getPrecio())
interface IItem {
  readonly id: IdItem;
  titulo: string;
  anioPublicacion: number;
  disponible: boolean;
  descripcion?: string;
  mostrarInfo(): string;
}

// ---------------------------------------------------------
// Clase base
// ---------------------------------------------------------

class ItemInventario implements IItem {
  readonly id: IdItem;
  titulo: string;
  private precio: number;
  anioPublicacion: number;
  disponible: boolean;
  descripcion?: string;

  constructor(
    id: IdItem,
    titulo: string,
    precio: number,
    anioPublicacion: number,
    disponible: boolean,
    descripcion?: string,
  ) {
    this.id = id;
    this.titulo = titulo;
    this.precio = precio;
    this.anioPublicacion = anioPublicacion;
    this.disponible = disponible;
    this.descripcion = descripcion;
  }

  mostrarInfo(): string {
    return `ID: ${this.id} | ${this.titulo} | ${this.precio}€ | ${this.anioPublicacion}`;
  }

  getPrecio(): number {
    return this.precio;
  }

  setPrecio(nuevo: number): void {
    if (nuevo <= 0) throw new Error("El precio debe ser mayor que 0");
    this.precio = nuevo;
  }

  toggleDisponibilidad(): void {
    this.disponible = !this.disponible;
  }
}

// ---------------------------------------------------------
// Clase Videojuego
// ---------------------------------------------------------

class Videojuego extends ItemInventario {
  plataformas: Plataforma[];
  genero: GeneroVideojuego;
  desarrollador: string;
  multijugador: boolean;

  constructor(
    id: IdItem,
    titulo: string,
    precio: number,
    anioPublicacion: number,
    disponible: boolean,
    plataformas: Plataforma[],
    genero: GeneroVideojuego,
    desarrollador: string,
    multijugador: boolean,
    descripcion?: string,
  ) {
    super(id, titulo, precio, anioPublicacion, disponible, descripcion);
    this.plataformas = plataformas;
    this.genero = genero;
    this.desarrollador = desarrollador;
    this.multijugador = multijugador;
  }

  mostrarInfo(): string {
    const plats = this.plataformas.join(", ");
    return `🎮 ${this.titulo} (${this.genero}) | ${plats} | ${this.desarrollador} | ${this.getPrecio()}€`;
  }

  agregarPlataforma(p: Plataforma): void {
    if (!this.plataformas.includes(p)) {
      this.plataformas.push(p);
    }
  }
}

// ---------------------------------------------------------
// Clase Libro
// ---------------------------------------------------------

class Libro extends ItemInventario {
  autor: string;
  genero: GeneroLibro;
  paginas: number;
  isbn?: string;

  constructor(
    id: IdItem,
    titulo: string,
    precio: number,
    anioPublicacion: number,
    disponible: boolean,
    autor: string,
    genero: GeneroLibro,
    paginas: number,
    isbn?: string,
  ) {
    super(id, titulo, precio, anioPublicacion, disponible);
    this.autor = autor;
    this.genero = genero;
    this.paginas = paginas;
    this.isbn = isbn;
  }

  mostrarInfo(): string {
    return `📚 ${this.titulo} | ${this.autor} | ${this.genero} | ${this.paginas} págs. | ${this.getPrecio()}€`;
  }
}

// ---------------------------------------------------------
// Clase Inventario
// ---------------------------------------------------------

class Inventario {
  nombre: string;
  private items: ItemInventario[] = [];

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  agregar(item: ItemInventario): void {
    if (this.items.some((i) => i.id === item.id)) {
      throw new Error(`Ya existe un item con id ${item.id}`);
    }
    this.items.push(item);
  }

  buscarPorId(id: IdItem): ItemInventario | undefined {
    return this.items.find((i) => i.id === id);
  }

  buscarPorTitulo(titulo: string): ItemInventario[] {
    return this.items.filter((i) => i.titulo.toLowerCase().includes(titulo.toLowerCase()));
  }

  eliminar(id: IdItem): boolean {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }

  listarTodos(): void {
    console.log(`\n📦 Inventario: ${this.nombre} (${this.items.length} items)`);
    this.items.forEach((i) => console.log(" -", i.mostrarInfo()));
  }

  contarItems(): number {
    return this.items.length;
  }

  getItems(): ItemInventario[] {
    return [...this.items];
  }
}

// ---------------------------------------------------------
// Pruebas
// ---------------------------------------------------------

const inventario = new Inventario("Mi Colección");

const witcher = new Videojuego(
  1, "The Witcher 3", 39.99, 2015, true,
  [Plataforma.PC, Plataforma.PS5], GeneroVideojuego.RPG, "CD Projekt Red", false,
);

const fifa = new Videojuego(
  2, "FIFA 24", 69.99, 2023, false,
  [Plataforma.PS5, Plataforma.Xbox], GeneroVideojuego.Deportes, "EA Sports", true,
);

const dune = new Libro("L001", "Dune", 12.5, 1965, true, "Frank Herbert", GeneroLibro.CienciaFiccion, 412);
const hobbit = new Libro("L002", "El Hobbit", 9.99, 1937, true, "J.R.R. Tolkien", GeneroLibro.Fantasia, 310);

inventario.agregar(witcher);
inventario.agregar(fifa);
inventario.agregar(dune);
inventario.agregar(hobbit);

console.log("=== FASE 3: Clases — SOLUCIÓN ===");

inventario.listarTodos();

console.log("\nBuscando id=1:", inventario.buscarPorId(1)?.mostrarInfo());
console.log('Buscando "with":', inventario.buscarPorTitulo("with").map((i) => i.titulo));

inventario.eliminar(2);
console.log("\nTras eliminar FIFA 24:");
inventario.listarTodos();

witcher.agregarPlataforma(Plataforma.Switch);
console.log("\nThe Witcher ahora en:", witcher.plataformas.join(", "));
