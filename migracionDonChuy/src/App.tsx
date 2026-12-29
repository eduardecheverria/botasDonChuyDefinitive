import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.tsx';
import Catalogo from './pages/Catalogo.tsx';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta principal */}
        <Route path="/" element={<Home />} />
        
        {/* Catálogo y búsqueda de productos */}
        <Route path="/productos" element={<Catalogo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;