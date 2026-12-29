import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import {
  CATEGORIAS,
  PRODUCTOS,
  TIENDAS,
  WHATSAPP_BASE_URL,
  formatearPrecio,
  type CategoriaId,
  type TiendaId,
} from '../data/productos'
import './catalogoStyles.css'

type OrdenId = 'relevancia' | 'precio-asc' | 'precio-desc' | 'nombre-asc'

const CATEGORIAS_VALIDAS = new Set<string>(CATEGORIAS.map((c) => c.id))
const TIENDAS_VALIDAS = new Set<string>(Object.keys(TIENDAS))

const Catalogo = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)

  const rawCategoria = searchParams.get('categoria') ?? ''
  const categoriasActivas = useMemo(() => {
    const ids = rawCategoria
      .split(',')
      .map((item) => item.trim())
      .filter((item): item is CategoriaId => CATEGORIAS_VALIDAS.has(item))
    return Array.from(new Set(ids))
  }, [rawCategoria])

  const rawTienda = searchParams.get('tienda') ?? ''
  const tiendaActiva = TIENDAS_VALIDAS.has(rawTienda)
    ? (rawTienda as TiendaId)
    : 'todas'

  const busqueda = searchParams.get('q') ?? ''
  const precioMin = searchParams.get('min') ?? ''
  const precioMax = searchParams.get('max') ?? ''
  const orden = (searchParams.get('orden') ?? 'relevancia') as OrdenId

  // Al entrar al catálogo desde otra página, desplazamos al inicio
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const actualizarParametro = (clave: string, valor: string) => {
    const siguientes = new URLSearchParams(searchParams)
    if (!valor || valor === 'todas' || valor === 'relevancia') {
      siguientes.delete(clave)
    } else {
      siguientes.set(clave, valor)
    }
    setSearchParams(siguientes, { replace: true })
  }

  const alternarCategoria = (id: CategoriaId) => {
    const siguientes = categoriasActivas.includes(id)
      ? categoriasActivas.filter((catId) => catId !== id)
      : [...categoriasActivas, id]

    actualizarParametro('categoria', siguientes.join(','))
  }

  const limpiarFiltros = () => {
    setSearchParams({}, { replace: true })
  }

  const productosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase()
    const minNum = precioMin !== '' ? Number(precioMin) : null
    const maxNum = precioMax !== '' ? Number(precioMax) : null

    const lista = PRODUCTOS.filter((producto) => {
      if (
        categoriasActivas.length > 0 &&
        !categoriasActivas.includes(producto.categoria)
      ) {
        return false
      }
      if (tiendaActiva !== 'todas' && producto.tienda !== tiendaActiva) {
        return false
      }
      if (termino) {
        const coincide =
          producto.nombre.toLowerCase().includes(termino) ||
          producto.descripcion.toLowerCase().includes(termino)
        if (!coincide) return false
      }
      if (minNum !== null && !Number.isNaN(minNum) && producto.precio < minNum) {
        return false
      }
      if (maxNum !== null && !Number.isNaN(maxNum) && producto.precio > maxNum) {
        return false
      }
      return true
    })

    const copia = [...lista]
    switch (orden) {
      case 'precio-asc':
        copia.sort((a, b) => a.precio - b.precio)
        break
      case 'precio-desc':
        copia.sort((a, b) => b.precio - a.precio)
        break
      case 'nombre-asc':
        copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
        break
      default:
        copia.sort((a, b) => Number(Boolean(b.destacado)) - Number(Boolean(a.destacado)))
        break
    }

    return copia
  }, [categoriasActivas, tiendaActiva, busqueda, precioMin, precioMax, orden])

  const nombresCategoriasActivas = categoriasActivas
    .map((id) => CATEGORIAS.find((c) => c.id === id)?.nombre)
    .filter((nombre): nombre is string => Boolean(nombre))

  const textoCategorias =
    nombresCategoriasActivas.length === 0
      ? ''
      : nombresCategoriasActivas.length === 1
        ? nombresCategoriasActivas[0]
        : nombresCategoriasActivas.length === 2
          ? `${nombresCategoriasActivas[0]} y ${nombresCategoriasActivas[1]}`
          : `${nombresCategoriasActivas.slice(0, 2).join(', ')} +${nombresCategoriasActivas.length - 2}`

  const tituloPagina = textoCategorias
    ? textoCategorias
    : tiendaActiva !== 'todas'
      ? TIENDAS[tiendaActiva]
      : 'Todos los productos'

  const cantidadFiltrosActivos =
    categoriasActivas.length +
    Number(tiendaActiva !== 'todas') +
    Number(busqueda.trim() !== '') +
    Number(precioMin !== '') +
    Number(precioMax !== '') +
    Number(orden !== 'relevancia')

  const hayFiltrosActivos = cantidadFiltrosActivos > 0

  const construirUrlWhatsApp = (nombre: string, precio: number) => {
    const mensaje = `Hola, me interesa información sobre: ${nombre} (${formatearPrecio(precio)}).`
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(mensaje)}`
  }

  return (
    <>
      <Header />

      <main className="catalogo-page">
        <section className="catalogo-header">
          <nav className="catalogo-breadcrumb" aria-label="Ruta de navegación">
            <Link to="/">Inicio</Link>
            <span aria-hidden="true">/</span>
            <span>Catálogo</span>
            {textoCategorias && (
              <>
                <span aria-hidden="true">/</span>
                <span>{textoCategorias}</span>
              </>
            )}
          </nav>

          <div className="catalogo-title-row">
            <div>
              <h1>{tituloPagina}</h1>
              <p className="catalogo-count" aria-live="polite">
                {productosFiltrados.length}{' '}
                {productosFiltrados.length === 1
                  ? 'producto encontrado'
                  : 'productos encontrados'}
              </p>
            </div>

            <Link to="/" className="catalogo-back-link">
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              Volver al inicio
            </Link>
          </div>

          <div className="catalogo-toolbar">
            <button
              type="button"
              className={`catalogo-toggle-btn ${filtrosAbiertos ? 'is-open' : ''}`}
              aria-expanded={filtrosAbiertos}
              aria-controls="catalogo-panel-filtros"
              onClick={() => setFiltrosAbiertos((prev) => !prev)}
            >
              <i className="fa-solid fa-sliders" aria-hidden="true"></i>
              <span>{filtrosAbiertos ? 'Ocultar filtros' : 'Buscar y filtrar'}</span>
              {cantidadFiltrosActivos > 0 && (
                <span className="catalogo-toggle-badge">{cantidadFiltrosActivos}</span>
              )}
              <i className="fa-solid fa-chevron-down catalogo-toggle-chevron" aria-hidden="true"></i>
            </button>

            {hayFiltrosActivos && (
              <button
                type="button"
                className="catalogo-clear-link"
                onClick={limpiarFiltros}
              >
                Limpiar filtros
              </button>
            )}
          </div>

          <div
            id="catalogo-panel-filtros"
            className={`catalogo-panel-collapse ${filtrosAbiertos ? 'is-open' : ''}`}
            inert={!filtrosAbiertos}
          >
            <div className="catalogo-panel-inner">
              <div className="catalogo-filter-group">
                <span className="catalogo-filter-label">
                  Categorías {categoriasActivas.length > 0 && `(${categoriasActivas.length})`}
                </span>
                <div className="catalogo-chips" role="group" aria-label="Categorías">
                  <button
                    type="button"
                    aria-pressed={categoriasActivas.length === 0}
                    className={`catalogo-chip ${categoriasActivas.length === 0 ? 'is-active' : ''}`}
                    onClick={() => actualizarParametro('categoria', 'todas')}
                  >
                    Todas
                  </button>
                  {CATEGORIAS.map((cat) => {
                    const activa = categoriasActivas.includes(cat.id)
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={activa}
                        className={`catalogo-chip ${activa ? 'is-active' : ''}`}
                        onClick={() => alternarCategoria(cat.id)}
                      >
                        {cat.nombre}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="catalogo-controls">
                <div className="catalogo-field catalogo-field-search">
                  <label htmlFor="catalogo-busqueda">Buscar producto</label>
                  <div className="catalogo-search-box">
                    <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                    <input
                      id="catalogo-busqueda"
                      type="search"
                      placeholder="Ej. bota, sombrero, piel..."
                      value={busqueda}
                      onChange={(e) => actualizarParametro('q', e.target.value)}
                    />
                  </div>
                </div>

                <div className="catalogo-field">
                  <label htmlFor="catalogo-tienda">Tienda</label>
                  <select
                    id="catalogo-tienda"
                    value={tiendaActiva}
                    onChange={(e) => actualizarParametro('tienda', e.target.value)}
                  >
                    <option value="todas">Ambas tiendas</option>
                    <option value="don-chuy">Botas Don Chuy</option>
                    <option value="el-rey">El Rey</option>
                  </select>
                </div>

                <div className="catalogo-field">
                  <label htmlFor="catalogo-orden">Ordenar por</label>
                  <select
                    id="catalogo-orden"
                    value={orden}
                    onChange={(e) => actualizarParametro('orden', e.target.value)}
                  >
                    <option value="relevancia">Destacados</option>
                    <option value="precio-asc">Precio: más barato a más caro</option>
                    <option value="precio-desc">Precio: más caro a más barato</option>
                    <option value="nombre-asc">Nombre: A - Z</option>
                  </select>
                </div>

                <div className="catalogo-field">
                  <label htmlFor="catalogo-min">Precio mínimo</label>
                  <input
                    id="catalogo-min"
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="$0"
                    value={precioMin}
                    onChange={(e) => actualizarParametro('min', e.target.value)}
                  />
                </div>

                <div className="catalogo-field">
                  <label htmlFor="catalogo-max">Precio máximo</label>
                  <input
                    id="catalogo-max"
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="Sin límite"
                    value={precioMax}
                    onChange={(e) => actualizarParametro('max', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="catalogo-results" aria-label="Resultados de productos">
          {productosFiltrados.length === 0 ? (
            <div className="catalogo-empty">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
              <h2>No encontramos productos con esos filtros</h2>
              <p>Prueba cambiando el texto de búsqueda, el rango de precio o la categoría.</p>
              <button
                type="button"
                className="catalogo-whatsapp-btn"
                onClick={limpiarFiltros}
              >
                Ver todos los productos
              </button>
            </div>
          ) : (
            <div
              key={`${categoriasActivas.join(',')}-${tiendaActiva}-${orden}`}
              className="catalogo-grid"
            >
              {productosFiltrados.map((producto) => {
                const catNombre =
                  CATEGORIAS.find((c) => c.id === producto.categoria)?.nombre ??
                  producto.categoria
                return (
                  <article key={producto.id} className="catalogo-card">
                    <div className="catalogo-card-img">
                      <img src={producto.imagen} alt={producto.nombre} loading="lazy" />
                      <span className="catalogo-badge">{catNombre}</span>
                    </div>

                    <div className="catalogo-card-body">
                      <span className="catalogo-store">{TIENDAS[producto.tienda]}</span>
                      <h3>{producto.nombre}</h3>
                      <p className="catalogo-desc">{producto.descripcion}</p>

                      <div className="catalogo-card-footer">
                        <strong className="catalogo-price">
                          {formatearPrecio(producto.precio)}
                        </strong>
                        <a
                          href={construirUrlWhatsApp(producto.nombre, producto.precio)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="catalogo-whatsapp-btn"
                        >
                          <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                          Pedir
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Catalogo
