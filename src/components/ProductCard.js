// src/components/ProductCard.js
import { Card, Badge } from 'react-bootstrap';

function ProductCard({ product }) {
  return (
    <Card 
      className="border-0 shadow-lg h-100 overflow-hidden"
      style={{
        borderRadius: '1.6rem',
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="img-fluid w-100"
          style={{
            height: '340px',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={(e) => (e.target.style.transform = 'scale(1.09)')}
          onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
        />
      </div>

      <Card.Body className="p-4 d-flex flex-column">
        <h2 
          className="fw-bold text-dark mb-2" 
          style={{ letterSpacing: '0.4px', fontSize: '1.6rem' }}
        >
          {product.name}
        </h2>

        <p className="fs-3 fw-semibold text-danger mb-3" style={{ fontFamily: 'serif' }}>
          {product.price.toFixed(2)} DA
        </p>

        <Badge 
          bg="dark" 
          className="px-3 py-2 rounded-pill fs-6 align-self-start mb-3"
        >
          Édition Limitée
        </Badge>

        <p className="text-muted lh-lg flex-grow-1" style={{ fontSize: '1.05rem' }}>
          {product.description}
        </p>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;