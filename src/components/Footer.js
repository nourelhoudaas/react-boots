// src/components/Footer.js
import { Container, Row, Col } from 'react-bootstrap';
import { FaInstagram, FaFacebookF, FaTiktok, FaEnvelope, FaPhone } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="text-white py-5"
      style={{
        background: 'linear-gradient(135deg, #1a0f0f 0%, #0f0707 100%)',
        borderTop: '1px solid rgba(255,255,255,0.08)'
      }}
    >
      <Container>
        <Row className="gy-5">
          {/* Colonne 1 - Marque & slogan */}
          <Col lg={4} md={6}>
            <h4 className="fw-bold mb-3" style={{ letterSpacing: '1.5px' }}>
              Parfums d'Élite
            </h4>
            <p className="text-white-75 mb-4" style={{ maxWidth: '320px' }}>
              Des essences rares pour les âmes qui laissent une empreinte inoubliable.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-white-75 fs-5 hover-lift">
                <FaInstagram />
              </a>
              <a href="#" className="text-white-75 fs-5 hover-lift">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white-75 fs-5 hover-lift">
                <FaTiktok />
              </a>
            </div>
          </Col>

          {/* Colonne 2 - Liens rapides */}
          <Col lg={2} md={3} sm={6}>
            <h6 className="fw-semibold mb-3 text-uppercase">Liens</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#" className="text-white-75">Boutique</a></li>
              <li><a href="#" className="text-white-75">Nouveautés</a></li>
              <li><a href="#" className="text-white-75">Promotions</a></li>
              <li><a href="#" className="text-white-75">Blog</a></li>
            </ul>
          </Col>

          {/* Colonne 3 - Support */}
          <Col lg={3} md={3} sm={6}>
            <h6 className="fw-semibold mb-3 text-uppercase">Support</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#" className="text-white-75">Livraison & Retours</a></li>
              <li><a href="#" className="text-white-75">FAQ</a></li>
              <li><a href="#" className="text-white-75">Conditions générales</a></li>
              <li><a href="#" className="text-white-75">Politique de confidentialité</a></li>
            </ul>
          </Col>

          {/* Colonne 4 - Contact */}
          <Col lg={3} md={6}>
            <h6 className="fw-semibold mb-3 text-uppercase">Contact</h6>
            <ul className="list-unstyled text-white-75">
              <li className="mb-2">
                <FaEnvelope className="me-2" /> contact@parfums-elite.dz
              </li>
              <li className="mb-2">
                <FaPhone className="me-2" /> +213 770 00 00 00
              </li>
              <li className="mt-3">
                Alger, Algérie
              </li>
            </ul>
          </Col>
        </Row>

        {/* Barre inférieure */}
        <Row className="mt-5 pt-4 border-top border-white border-opacity-10">
          <Col md={6} className="text-center text-md-start">
            <small className="text-white-50">
              © {currentYear} Parfums d'Élite. Tous droits réservés.
            </small>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <small className="text-white-50">
              Fait avec passion à Alger
            </small>
          </Col>
        </Row>
      </Container>

      {/* Petit style hover pour les icônes et liens */}
      <style jsx>{`
        .hover-lift:hover {
          transform: translateY(-3px);
          transition: transform 0.2s ease;
          color: white !important;
        }
        .footer-links a {
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          line-height: 2;
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: white;
        }
      `}</style>
    </footer>
  );
}

export default Footer;