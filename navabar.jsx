import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <header style={{ padding: "12px", borderBottom: "1px solid #ddd" }}>
      <a href="/" style={{ fontWeight: "bold", marginRight: 12 }}>MiTienda</a>
      <nav style={{ display: "inline-block", marginRight: 12 }}>
        <a href="#inicio" style={{ marginRight: 8 }}>Inicio</a>
        <a href="#productos" style={{ marginRight: 8 }}>Productos</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <CartWidget />
    </header>
  );
}