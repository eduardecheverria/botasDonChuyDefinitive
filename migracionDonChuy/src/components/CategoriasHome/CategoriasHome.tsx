import { Link } from 'react-router-dom'
import { CATEGORIAS } from '../../data/productos'
import './categoriasHomeStyles.css'

const CategoriasHome = () => {
  return (
    <section id="categorias">
      <h2 className="section-title">CATEGORÍAS PRINCIPALES</h2>

      <div className="categories">
        {CATEGORIAS.map((categoria) => (
          <Link
            key={categoria.id}
            to={`/productos?categoria=${categoria.id}`}
            className="category"
          >
            <img src={categoria.imagen} alt={categoria.nombre} />
            <p>{categoria.nombre}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CategoriasHome
