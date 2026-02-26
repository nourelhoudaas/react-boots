import { Container, Row, Col } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Styles Swiper (obligatoire)
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import products from './/components/product';
import Footer from './components/Footer';

//  demander le nom dès le chargement (synchrone)
const getValidatedUserName = () => {
  const input = prompt("Tapez 'nour', 'houda' ou 'sayah'")?.trim().toLowerCase() ?? '';

  const nameMap = {
    nour:  'nour',
    houda: 'houda',
    sayah: 'sayah',
  };

  return nameMap[input] ?? (input === '' ? 'there' : (alert("Nom non reconnu."), 'there'));
};

const userName = getValidatedUserName();
function App() {
  let filteredProducts = [];

const productIdsByUser = {
  nour:  [1, 2],
  houda: [3, 4],
  sayah: [5, 6],
};

filteredProducts = products.filter(p =>
  (productIdsByUser[userName] ?? []).includes(p.id)
);

  return (
    <div 
      className="min-vh-100 d-flex flex-column"
      style={{
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}
    >
      <Navbar />

      <Container className="flex-grow-1 py-5">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold text-dark mb-2">
            Collection de cards pour <span className="text-primary">{userName}</span>
          </h1>
          <p className="fs-5 text-muted">
            Hello, <strong>{userName}</strong> 
          </p>

          {(userName !== "there" )&& (
            <img 
              src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(userName)}&backgroundColor=b6e3f4`}
              alt="Avatar"
              style={{ width: '90px', height: '90px', borderRadius: '50%', marginTop: '1rem' }}
            />
          )}
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
            1400: { slidesPerView: 2 },
          }}
          className="pb-5"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))
          ) : (
            <p className="text-center fs-4 text-muted w-100">
              Aucun produit disponible pour cet utilisateur.
            </p>
          )}
        </Swiper>
      </Container>
      <Footer />
    </div>
  );
}

export default App;