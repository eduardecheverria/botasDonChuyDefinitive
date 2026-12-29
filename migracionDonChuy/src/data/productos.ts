import categoriaBotas from '../assets/04-categoria-botas.png'
import categoriaSombreros from '../assets/05-categoria-sombreros.png'
import categoriaCinturones from '../assets/06-categoria-cinturones.png'
import categoriaCamisas from '../assets/07-categoria-camisas.png'
import categoriaPantalones from '../assets/08-categoria-pantalones.png'
import categoriaAccesorios from '../assets/09-categoria-accesorios.png'
import categoriaRopaTrabajo from '../assets/10-categoria-ropa-trabajo.png'
import categoriaHebillas from '../assets/11-categoria-hebillas.png'

export type CategoriaId =
  | 'botas'
  | 'sombreros'
  | 'cinturones'
  | 'camisas'
  | 'pantalones'
  | 'accesorios'
  | 'ropa-trabajo'
  | 'hebillas'

export type TiendaId = 'don-chuy' | 'el-rey'

export interface CategoriaInfo {
  id: CategoriaId
  nombre: string
  imagen: string
}

export interface Producto {
  id: string
  nombre: string
  descripcion: string
  precio: number
  categoria: CategoriaId
  tienda: TiendaId
  imagen: string
  destacado?: boolean
}

export const WHATSAPP_BASE_URL = 'https://wa.me/522212536873'

export const TIENDAS: Record<TiendaId, string> = {
  'don-chuy': 'Botas Don Chuy',
  'el-rey': 'El Rey',
}

export const CATEGORIAS: CategoriaInfo[] = [
  { id: 'botas', nombre: 'Botas', imagen: categoriaBotas },
  { id: 'sombreros', nombre: 'Sombreros', imagen: categoriaSombreros },
  { id: 'cinturones', nombre: 'Cinturones', imagen: categoriaCinturones },
  { id: 'camisas', nombre: 'Camisas', imagen: categoriaCamisas },
  { id: 'pantalones', nombre: 'Pantalones', imagen: categoriaPantalones },
  { id: 'accesorios', nombre: 'Accesorios', imagen: categoriaAccesorios },
  { id: 'ropa-trabajo', nombre: 'Ropa de trabajo', imagen: categoriaRopaTrabajo },
  { id: 'hebillas', nombre: 'Hebillas', imagen: categoriaHebillas },
]

/*
 * Catálogo inicial de ejemplo.
 * Sustituye precios, descripciones e imágenes por tu inventario real
 * o reemplaza este arreglo por una llamada a tu API cuando esté lista.
 */
export const PRODUCTOS: Producto[] = [
  {
    id: 'bota-vaquera-clasica',
    nombre: 'Bota vaquera clásica',
    descripcion: 'Piel resistente ideal para trabajo, vestir o hebillas.',
    precio: 2450,
    categoria: 'botas',
    tienda: 'don-chuy',
    imagen: categoriaBotas,
    destacado: true,
  },
  {
    id: 'bota-trabajo-suela-ruda',
    nombre: 'Bota de trabajo suela ruda',
    descripcion: 'Diseño reforzado con suela antiderrapante para uso diario.',
    precio: 1890,
    categoria: 'botas',
    tienda: 'don-chuy',
    imagen: categoriaBotas,
  },
  {
    id: 'bota-exotica-punta-cuadrada',
    nombre: 'Bota punta cuadrada premium',
    descripcion: 'Acabado artesanal para eventos y ocasiones especiales.',
    precio: 3650,
    categoria: 'botas',
    tienda: 'don-chuy',
    imagen: categoriaBotas,
  },
  {
    id: 'bota-media-cana-piel',
    nombre: 'Botín vaquero de piel',
    descripcion: 'Comodidad ligera con estilo clásico tradicional.',
    precio: 1650,
    categoria: 'botas',
    tienda: 'don-chuy',
    imagen: categoriaBotas,
  },
  {
    id: 'sombrero-vaquero-tradicional',
    nombre: 'Sombrero vaquero tradicional',
    descripcion: 'Estilo clásico en palma fina para toda ocasión.',
    precio: 950,
    categoria: 'sombreros',
    tienda: 'el-rey',
    imagen: categoriaSombreros,
    destacado: true,
  },
  {
    id: 'sombrero-fieltro-gala',
    nombre: 'Sombrero de fieltro gala',
    descripcion: 'Copa formada de alta calidad para eventos formales.',
    precio: 2800,
    categoria: 'sombreros',
    tienda: 'el-rey',
    imagen: categoriaSombreros,
  },
  {
    id: 'sombrero-palma-ventilado',
    nombre: 'Sombrero de palma ventilado',
    descripcion: 'Fresco y ligero para jornadas largas al sol.',
    precio: 680,
    categoria: 'sombreros',
    tienda: 'el-rey',
    imagen: categoriaSombreros,
  },
  {
    id: 'cinturon-vaquero-grabado',
    nombre: 'Cinturón vaquero grabado',
    descripcion: 'Cuero genuino con grabado floral artesanal.',
    precio: 790,
    categoria: 'cinturones',
    tienda: 'el-rey',
    imagen: categoriaCinturones,
  },
  {
    id: 'cinturon-liso-trabajo',
    nombre: 'Cinturón liso de trabajo',
    descripcion: 'Piel gruesa de alta durabilidad para uso rudo.',
    precio: 520,
    categoria: 'cinturones',
    tienda: 'el-rey',
    imagen: categoriaCinturones,
  },
  {
    id: 'cinturon-pitiado',
    nombre: 'Cinturón pitiado artesanal',
    descripcion: 'Bordado fino tradicional ideal para hebillas grandes.',
    precio: 1450,
    categoria: 'cinturones',
    tienda: 'el-rey',
    imagen: categoriaCinturones,
  },
  {
    id: 'camisa-vaquera-cuadros',
    nombre: 'Camisa vaquera de cuadros',
    descripcion: 'Comodidad y presencia con broches de presión.',
    precio: 690,
    categoria: 'camisas',
    tienda: 'el-rey',
    imagen: categoriaCamisas,
    destacado: true,
  },
  {
    id: 'camisa-vaquera-lisa',
    nombre: 'Camisa vaquera corte clásico',
    descripcion: 'Tela fresca de algodón resistente para diario o fiesta.',
    precio: 850,
    categoria: 'camisas',
    tienda: 'el-rey',
    imagen: categoriaCamisas,
  },
  {
    id: 'pantalon-mezclilla-trabajo',
    nombre: 'Pantalón de mezclilla clásico',
    descripcion: 'Resistente para trabajo y uso diario con bota.',
    precio: 720,
    categoria: 'pantalones',
    tienda: 'el-rey',
    imagen: categoriaPantalones,
    destacado: true,
  },
  {
    id: 'pantalon-mezclilla-stretch',
    nombre: 'Pantalón mezclilla corte vaquero',
    descripcion: 'Ajuste cómodo pensado para lucir con tus botas.',
    precio: 920,
    categoria: 'pantalones',
    tienda: 'el-rey',
    imagen: categoriaPantalones,
  },
  {
    id: 'kit-limpieza-botas',
    nombre: 'Kit de cuidado para botas',
    descripcion: 'Incluye crema nutritiva, cepillo y paño protector.',
    precio: 380,
    categoria: 'accesorios',
    tienda: 'don-chuy',
    imagen: categoriaAccesorios,
  },
  {
    id: 'cartera-piel-vaquera',
    nombre: 'Cartera de piel vaquera',
    descripcion: 'Compacta y duradera con costuras reforzadas.',
    precio: 490,
    categoria: 'accesorios',
    tienda: 'el-rey',
    imagen: categoriaAccesorios,
  },
  {
    id: 'chamarra-trabajo-lona',
    nombre: 'Chamarra de trabajo reforzada',
    descripcion: 'Protección y abrigo para jornadas en el campo.',
    precio: 1350,
    categoria: 'ropa-trabajo',
    tienda: 'el-rey',
    imagen: categoriaRopaTrabajo,
  },
  {
    id: 'camisola-trabajo-algodon',
    nombre: 'Camisola de trabajo manga larga',
    descripcion: 'Tela gruesa transpirable de alta resistencia.',
    precio: 620,
    categoria: 'ropa-trabajo',
    tienda: 'el-rey',
    imagen: categoriaRopaTrabajo,
  },
  {
    id: 'hebilla-vaquera-bronce',
    nombre: 'Hebilla vaquera tono bronce',
    descripcion: 'Relieve clásico compatible con cinturones anchos.',
    precio: 540,
    categoria: 'hebillas',
    tienda: 'el-rey',
    imagen: categoriaHebillas,
  },
  {
    id: 'hebilla-charra-grabada',
    nombre: 'Hebilla charra grabada',
    descripcion: 'Detalle artesanal de gala con acabado brillante.',
    precio: 1180,
    categoria: 'hebillas',
    tienda: 'el-rey',
    imagen: categoriaHebillas,
  },
]

export function formatearPrecio(precio: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(precio)
}
