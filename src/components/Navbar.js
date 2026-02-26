// src/components/Navbar.js
import { Navbar as BSNavbar, Container, Nav } from 'react-bootstrap';

function Navbar() {
  return (
    <BSNavbar 
      expand="lg" 
      className="py-3 shadow-sm"
      style={{ 
        background: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}
    >
      <Container>
        <BSNavbar.Brand 
          href="#" 
          className="fw-bold fs-4"
          style={{ color: '#2c3e50', letterSpacing: '1px' }}
        >
          Parfums d'Élite
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#" className="fw-medium">Boutique</Nav.Link>
            <Nav.Link href="#" className="fw-medium">Nouveautés</Nav.Link>
            <Nav.Link href="#" className="fw-medium">À propos</Nav.Link>
            <Nav.Link href="#" className="fw-medium">Contact</Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;