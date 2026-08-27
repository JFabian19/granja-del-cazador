export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

type RawDish = [string, string, string?];
type RawCategory = [string, string, RawDish[]];

const categories: RawCategory[] = [
  ['recomendaciones', 'Recomendaciones del chef', [
    ['Tallarín verde', 'S/. 20', 'Con 1/4 de pollo, churrasco o chuleta a la parrilla.'], ['Fettuccini a la huancaína', 'S/. 20', 'Con 1/4 de pollo, churrasco o chuleta a la parrilla.'], ['Lomo al jugo', 'S/. 20'], ['Churrasco a lo pobre', 'S/. 25'], ['Chaufa a lo pobre', 'S/. 20'], ['Brochetas de pollo', 'S/. 20'],
  ]],
  ['pollos', 'Pollos a la brasa', [
    ['1/8 de pollo', 'S/. 12'], ['1/4 de pollo', 'S/. 16'], ['1/2 pollo', 'S/. 30'], ['1 pollo entero', 'S/. 52'], ['Oferta: 1 pollo', 'S/. 58', 'Papas abundantes, ensalada, cremas, 1/4 de pollo y gaseosa 1.5 L.'], ['Ofertón: 1 pollo', 'S/. 65', 'Papas abundantes, ensalada, cremas, 1/2 pollo y gaseosa 1.5 L.'], ['Súper ofertón: 1 pollo', 'S/. 72', 'Papas abundantes, ensalada, cremas, 1/4 de pollo, chaufa y gaseosa 1.5 L.'],
  ]],
  ['parrillas', 'Parrillas', [
    ['Chuleta a la parrilla', 'S/. 20'], ['Pechuga light', 'S/. 20'], ['Porción de anticuchos', 'S/. 20'], ['Pechuga a la parrilla', 'S/. 20'], ['Parrilla del cazador', 'S/. 80', 'Chuleta, churrasco, 1/4 pollo, anticucho, molleja, chorizo, pechuga, papas, ensalada y gaseosa 1.5 L.'], ['Parrilla mixta', 'S/. 65', 'Chuleta, churrasco, 1/8 pollo, anticucho, molleja, chorizo, pechuga, papas, ensalada y bebida 1 L.'],
  ]],
  ['mostros', 'Mostros y salchipapas', [['Mostro', 'S/. 17'], ['Mostrito', 'S/. 14'], ['Salchipapa simple', 'S/. 10'], ['Salchipapa especial', 'S/. 12']]],
  ['caldos', 'Caldo de gallina', [['Caldo solo', 'S/. 8'], ['Caldo con presa', 'S/. 11'], ['Sustancia', 'S/. 12']]],
  ['criollos', 'Platos criollos', [['Lomo saltado', 'S/. 18'], ['Tallarín saltado', 'S/. 18'], ['Pollo saltado', 'S/. 18'], ['Milanesa de pollo', 'S/. 20'], ['Bisteck a lo pobre', 'S/. 25'], ['Bisteck apanado', 'S/. 25']]],
  ['chifa', 'Chifa', [['Sopa wantán', 'S/. 12'], ['Arroz chaufa', 'S/. 12'], ['Aeropuerto', 'S/. 12'], ['Combinado', 'S/. 18'], ['Salvaje', 'S/. 18'], ['Tallarín chino', 'S/. 18'], ['Chaufa selvático', 'S/. 18'], ['Tipakay', 'S/. 18'], ['Chijaukay', 'S/. 18'], ['Limonkay', 'S/. 18'], ['Pollo con piña', 'S/. 18'], ['Pollo con tamarindo', 'S/. 18'], ['Pollo con durazno', 'S/. 18'], ['Pollo con verduras', 'S/. 18']]],
  ['guarniciones', 'Guarniciones', [['Porción de ensalada', 'S/. 8'], ['Ensalada de palta', 'S/. 7'], ['1/2 porción de papas', 'S/. 7'], ['1 porción de papas', 'S/. 12']]],
  ['tragos', 'Tragos y cervezas', [['Pisco sour', 'S/. 10'], ['Algarrobina', 'S/. 12'], ['Piña colada', 'S/. 15'], ['Mojito', 'S/. 10'], ['Machupicchu', 'S/. 15'], ['Cuba libre', 'S/. 10'], ['Chilcano', 'S/. 10'], ['Primavera', 'S/. 10'], ['Whisky roja', 'S/. 100'], ['Cerveza blanca', 'S/. 10'], ['Cerveza negra', 'S/. 12'], ['Cerveza trigo', 'S/. 12'], ['Vino Queirolo', 'S/. 30'], ['Vino Tabernero', 'S/. 30'], ['Vino Tacama', 'S/. 30'], ['Cerveza lata', 'S/. 8'], ['Cerveza Corona', 'S/. 8']]],
  ['bebidas', 'Gaseosas e infusiones', [['Inca Kola 3 L', 'S/. 18'], ['Inca Kola 1.5 L', 'S/. 10'], ['Inca Kola 1 L', 'S/. 8'], ['Inca Kola gordita', 'S/. 5'], ['Coca Cola 1 L', 'S/. 8'], ['Gaseosa personal', 'S/. 3'], ['Agua mineral', 'S/. 3'], ['Chicha morada 1 L', 'S/. 12'], ['Limonada frozen 1 L', 'S/. 12'], ['Café', 'S/. 4'], ['Té', 'S/. 3'], ['Anís', 'S/. 3'], ['Manzanilla', 'S/. 3']]],
  ['postres', 'Postres', [['Torta porción', 'S/. 7'], ['Porción de durazno', 'S/. 7']]],
];

export const DEFAULT_MENU_DATA: Category[] = categories.map(([id, nombre, items], categoryIndex) => ({
  id,
  nombre,
  items: items.map(([dishName, precio, descripcion], dishIndex) => ({
    nombre: dishName,
    precio,
    descripcion: descripcion ?? 'Preparación especial de la casa.',
    imagen: `/assets/plato-${String(((categoryIndex * 7 + dishIndex) % 16) + 1).padStart(2, '0')}.jpg`,
  })),
}));
