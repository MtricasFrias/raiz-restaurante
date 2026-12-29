// TODO LO QUE CAMBIA ESTÁ AQUÍ: teléfono, horario, precios y platos. Guardar y volver a subir la carpeta.
const RAIZ = {
  whatsapp: '573508599353',        // con 57 adelante y sin espacios
  instagram: 'raiz_libano',
  direccion: '',                   // ej: 'Calle 5 # 10-20, Líbano, Tolima'. Vacío = no se muestra.
  horario: '',                     // ej: 'Jueves a domingo, 12 m. a 9 p. m.'. Vacío = no se muestra.
  dias: [4, 5, 6, 0],              // días que abren: 0 domingo, 1 lunes ... 6 sábado
};

const ACOMP = ['Papas rústicas', 'Vegetales salteados', 'Spaghetti al burro'];

// n nombre · p precio · con precio con maridaje · l frase · i lo que lleva · v qué tomar · ac lleva acompañamiento a elección
const PLATOS = [
  {c: 'Para empezar', id: 'bruschetta', n: 'Bruschetta de burrata', p: 16000, l: 'Pan de masa madre tostado al ajo, burrata y tomate confitado.', i: ['Tomate cherry', 'Albahaca', 'Reducción balsámica'], v: 'Prosecco Mionetto o Altozano Verdejo'},
  {c: 'Para empezar', id: 'caprese', n: 'Insalata caprese', p: 18000, l: 'Tomate maduro de huerta, mozzarella fresca y albahaca.', i: ['Aceite de oliva extravirgen', 'Flor de sal', 'Balsámico'], v: 'Santa Carolina Sauvignon Blanc o Prosecco Mionetto'},
  {c: 'Para empezar', id: 'carpaccio', n: 'Carpaccio de res', p: 20000, l: 'Láminas finas de lomo madurado con lascas de Grana Padano.', i: ['Rúcula', 'Alcaparras baby', 'Limón y oliva'], v: 'Piccini Chianti o Santa Helena Carmenère'},
  {c: 'Para empezar', id: 'tabla-raiz', n: 'Tabla RAÍZ', extra: 'Para una persona. Incluye una copa de vino.', p: 42000, l: 'Quesos madurados, serrano, chorizo vela, nueces, uvas y miel.', i: ['Parmesano', 'Provolone', 'Gorgonzola', 'Salami'], v: 'Viene con Carmenère o Malbec'},
  {c: 'Para empezar', id: 'tabla-toscana', n: 'Tabla Toscana', extra: 'Para compartir. Incluye dos copas de vino.', p: 74000, l: 'Burrata al pesto, prosciutto, salami italiano y cuatro quesos.', i: ['Tomates secos', 'Aceitunas', 'Coulis de frutos rojos', 'Pan artesanal'], v: 'Viene con Malbec o Cabernet Sauvignon'},

  {c: 'Pasta y risotto', id: 'carbonara', n: 'Fettuccine alla carbonara', p: 30000, con: 55000, l: 'Pasta al huevo, guanciale crujiente, yema y pecorino.', i: ['Pimienta recién molida', 'Pecorino romano'], v: 'Santa Carolina Sauvignon Blanc o Piccini Memoro Bianco'},
  {c: 'Pasta y risotto', id: 'ragu', n: 'Rigatoni al ragù', p: 30000, con: 55000, l: 'Res cocida lento en vino tinto y tomate San Marzano.', i: ['Hierbas del huerto', 'Lascas de parmesano'], v: 'Malbec Marqués de la Colina o Piccini Chianti'},
  {c: 'Pasta y risotto', id: 'cannelloni', n: 'Cannelloni della casa', p: 31000, con: 56000, l: 'Rellenos de ragù, ricotta y espinaca, con pomodoro de la casa.', i: ['Teja de parmesano', 'Aceite de albahaca'], v: 'Piccini Chianti o Santa Helena Carmenère'},
  {c: 'Pasta y risotto', id: 'linguine', n: 'Linguine al limone e gamberi', p: 34000, con: 59000, l: 'Camarones tigre en mantequilla avellanada, ajo y limón.', i: ['Vino blanco', 'Perejil fresco', 'Ralladura de limón'], v: 'Altozano Verdejo o Ramón Bilbao Verdejo'},
  {c: 'Pasta y risotto', id: 'funghi', n: 'Risotto ai funghi e tartufo', p: 31000, con: 56000, l: 'Arborio cremoso, champiñones al ajillo y aroma de trufa negra.', i: ['Parmesano madurado', 'Mantequilla'], v: 'Santa Helena Carmenère o Piccini Chianti'},
  {c: 'Pasta y risotto', id: 'risotto-gamberi', n: 'Risotto al limone e gamberi', p: 35000, con: 60000, l: 'Arborio al vino blanco con camarones tigre y limón.', i: ['Parmesano', 'Ralladura cítrica'], v: 'Altozano Verdejo o Ramón Bilbao Verdejo'},

  {c: 'A la parrilla', id: 'punta-anca', n: 'Punta de anca al romero', extra: '300 g', p: 38000, con: 63000, ac: 1, l: 'Corte madurado con mantequilla de romero y reducción de vino tinto.', i: ['Romero', 'Vino tinto'], v: 'Malbec o Cabernet Marqués de la Colina'},
  {c: 'A la parrilla', id: 'solomillo', n: 'Solomillo en costra de hierbas', extra: '250 g', p: 38000, con: 63000, ac: 1, l: 'Lomo fino tierno, al término que quieras, con costra crujiente.', i: ['Romero', 'Tomillo', 'Ajo confitado', 'Panko'], v: 'Cabernet Marqués de la Colina o Piccini Chianti'},
  {c: 'A la parrilla', id: 'bondiola', n: 'Bondiola al balsámico', extra: '280 g', p: 32000, con: 57000, l: 'Cerdo glaseado en vino tinto, balsámico y miel, sobre polenta.', i: ['Polenta cremosa', 'Rúcula fresca', 'Romero'], v: 'Santa Helena Carmenère o Malbec'},
  {c: 'A la parrilla', id: 'pancetta', n: 'Pancetta croccante', extra: '260 g', p: 35000, con: 60000, l: 'Panceta de cocción lenta y piel crujiente, sobre risotto.', i: ['Balsámico al romero', 'Parmesano madurado'], v: 'Piccini Chianti o Santa Helena Carmenère'},
  {c: 'A la parrilla', id: 'parmigiana', n: 'Pollo alla parmigiana', extra: '250 g', p: 29000, con: 54000, ac: 1, l: 'Pechuga dorada en panko con pomodoro y mozzarella fundida.', i: ['Parmesano madurado', 'Albahaca'], v: 'Santa Helena Carmenère o Piccini Chianti'},
  {c: 'A la parrilla', id: 'pollo-limone', n: 'Pollo al limone', extra: '250 g', p: 28000, con: 53000, ac: 1, l: 'Pechuga a la parrilla con mantequilla de ajo, limón y alcaparras.', i: ['Vino blanco', 'Romero'], v: 'Santa Carolina Sauvignon Blanc o Altozano Verdejo'},

  {c: 'Mar y casa', id: 'salmon', n: 'Salmón al limón y finas hierbas', extra: '220 g', p: 39000, con: 64000, ac: 1, l: 'Piel crujiente, mantequilla avellanada y limón recién exprimido.', i: ['Alcaparras', 'Vino blanco', 'Finas hierbas'], v: 'Piccini Memoro Bianco o Ramón Bilbao Verdejo'},
  {c: 'Mar y casa', id: 'burger-toscana', n: 'Hamburguesa Toscana', extra: 'Con papas rústicas', p: 24000, con: 34000, l: 'Res a la parrilla, provolone fundido, tocineta y pesto.', i: ['160 g de carne', 'Cebolla caramelizada', 'Pan brioche'], v: 'Amber Ale artesanal o Club Colombia Roja', cerveza: 1},
  {c: 'Mar y casa', id: 'burger-tartufata', n: 'Hamburguesa Tartufata', extra: 'Con papas rústicas', p: 26000, con: 36000, l: 'Res, fontina, champiñones y mayonesa de trufa negra.', i: ['160 g de carne', 'Rúcula', 'Pan artesanal'], v: 'Porter o Stout artesanal, o Club Colombia Negra', cerveza: 1},
  {c: 'Mar y casa', id: 'crepe-pollo', n: 'Crepe de pollo al pesto', p: 22000, con: 47000, l: 'Pechuga salteada, mozzarella, tomates secos y pesto.', i: ['Albahaca', 'Bechamel ligera'], v: 'Altozano Verdejo o Santa Carolina Sauvignon Blanc'},
  {c: 'Mar y casa', id: 'crepe-quesos', n: 'Crepe quattro formaggi', p: 23000, con: 48000, l: 'Gorgonzola, parmesano, fontina y mozzarella con nueces.', i: ['Champiñones al ajillo', 'Nueces tostadas'], v: 'Piccini Memoro Bianco o Santa Helena Carmenère'},

  {c: 'Dulce', id: 'tiramisu', n: 'Tiramisú RAÍZ', p: 14000, l: 'Mascarpone, cacao amargo y espresso del Líbano.', i: ['Bizcochos en espresso', 'Cacao'], v: 'Un espresso del Líbano o amaretto'},
  {c: 'Dulce', id: 'panna-cotta', n: 'Panna cotta ai frutti rossi', p: 13000, l: 'Crema de vainilla con coulis tibio de frutos rojos.', i: ['Vainilla natural', 'Frutos rojos'], v: 'Prosecco Mionetto'},
  {c: 'Dulce', id: 'mini-crepe', n: 'Mini crepe de fresas y Nutella', p: 14000, l: 'Crepe tibia, fresas frescas y nueces tostadas.', i: ['Nutella', 'Azúcar glas'], v: 'Un espresso del Líbano o amaretto'},
  {c: 'Dulce', id: 'affogato', n: 'Affogato al caffè', p: 12000, l: 'Gelato de vainilla bañado en espresso caliente del Líbano.', i: ['Gelato artesanal', 'Café de origen'], v: ''},
];

// Vinos: copa de 150 ml y botella de 750 ml. Lo demás: un precio y, si aplica, opciones.
const BEBIDAS = [
  {g: 'Vinos tintos', x: [
    {id: 'malbec', n: 'Marqués de la Colina Malbec', d: 'Mendoza. Ciruela madura y cereza, taninos amables.', copa: 25000, bot: 105000},
    {id: 'cabernet-mc', n: 'Marqués de la Colina Cabernet Sauvignon', d: 'Mendoza. Frutos negros, pimiento dulce y especias.', copa: 25000, bot: 105000},
    {id: 'cabernet-sh', n: 'Santa Helena Cabernet Sauvignon', d: 'Valle Central. Mora y cassis, final equilibrado.', copa: 25000, bot: 105000},
    {id: 'carmenere', n: 'Santa Helena Carmenère', d: 'Valle Central. Frutos rojos, pimienta suave y vainilla.', copa: 25000, bot: 105000},
    {id: 'chianti', n: 'Piccini Chianti DOCG', d: 'Toscana. Sangiovese vibrante, cereza y hierbas.', copa: 34000, bot: 155000}]},
  {g: 'Vinos blancos y espumoso', x: [
    {id: 'santa-carolina', n: 'Santa Carolina Sauvignon Blanc o Chardonnay', d: 'Valle Central. Cítricos y manzana verde.', copa: 25000, bot: 105000},
    {id: 'altozano', n: 'Altozano Verdejo y Sauvignon Blanc', d: 'España. Fresco, herbal, fruta tropical.', copa: 25000, bot: 105000},
    {id: 'las-moras', n: 'Finca Las Moras Sauvignon Blanc', d: 'San Juan. Pomelo rosado, lima y hierba recién cortada.', copa: 28000, bot: 120000},
    {id: 'memoro', n: 'Piccini Memoro Bianco', d: 'Italia. Fruta blanca madura, flores y toque mineral.', copa: 32000, bot: 140000},
    {id: 'ramon-bilbao', n: 'Ramón Bilbao Verdejo', d: 'Rueda. Flores blancas, hinojo y cítricos maduros.', copa: 36000, bot: 165000},
    {id: 'mionetto', n: 'Mionetto Prosecco DOC Brut', d: 'Véneto. Burbuja fina, manzana dorada.', copa: 38000, bot: 175000}]},
  {g: 'Cervezas', x: [
    {id: 'club', n: 'Club Colombia', d: '330 ml', p: 10000, op: ['Dorada', 'Roja', 'Negra']},
    {id: 'importada', n: 'Importada', d: '330 ml', p: 12000, op: ['Stella Artois', 'Corona Extra']},
    {id: 'artesanal', n: 'Artesanal', d: '330 ml', p: 14000, op: ['Amber Ale', 'Porter o Stout']}]},
  {g: 'Sin alcohol', x: [
    {id: 'soda', n: 'Soda italiana', d: 'Sirope de fruta natural, hierbas y burbujas.', p: 11000, op: ['Frutos rojos', 'Maracuyá y albahaca', 'Lichi']},
    {id: 'granita', n: 'Granita siciliana', d: 'Granizado del sur de Italia.', p: 12000, op: ['Limón y menta', 'Frutos rojos']},
    {id: 'frullato', n: 'Frullato', d: 'Batido con leche fría o yogur artesanal.', p: 13000, op: ['Fresa', 'Mango', 'Banano y cacao']},
    {id: 'limonada', n: 'Limonada', d: 'Exprimida al momento.', p: 9000, op: ['Natural', 'Hierbabuena']},
    {id: 'limonada-coco', n: 'Limonada de coco', d: 'Cremosa, con limón fresco.', p: 11000},
    {id: 'agua', n: 'Agua mineral', d: '', p: 6000, op: ['Natural', 'Con gas']}]},
  {g: 'Café del Líbano', x: [
    {id: 'cafe', n: 'Espresso o americano', d: 'Café de origen, del Líbano, Tolima.', p: 6000, op: ['Espresso', 'Americano']}]},
];
