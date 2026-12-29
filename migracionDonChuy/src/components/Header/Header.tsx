import { Link, useLocation } from 'react-router-dom'
import './headerStyles.css'
import logosheader from '../../assets/logos-header.png'

const Header = () => {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`)

  return (
  <header>
    <div className="menu">☰</div>

    <div className="logos">
      <Link to="/" className="logos-link">
        <img
          src={logosheader}
          alt="Botas Don Chuy y El Rey de los Productos Vaqueros"
          className="logos-header-img"
        />
      </Link>
    </div>

    <nav>
      <Link to="/">Inicio</Link>
      <a href={sectionHref('#categorias')}>Categorías</a>
      <a href={sectionHref('#destacados')}>Destacados</a>
      <a href={sectionHref('#sucursales')}>Sucursales</a>
      <a href="https://wa.me/522212536873" className="btn"><i className="fa-brands fa-whatsapp"></i> Enviar WhatsApp</a>
    </nav>
  </header>
  )
}

export default Header
