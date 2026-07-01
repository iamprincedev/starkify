import { getProducts } from "../data/products";
import ProductCard from "../components/ProductCard";

const Home = () => {

  const item = getProducts(); // ✅ function call

  return (
    <div className="page">
      
      <div className="home-hero">
        <h1 className="home-title">Welcome to Starkify</h1>
        <p className="home-subtitle">Where Style Meets Vision</p>
      </div>

      <div className="container">
        <h2 className="page-title">Our Products</h2>

        <div className="product-grid">
          {item.map((item) => (
            <ProductCard item={item} key={item.id}/>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Home;