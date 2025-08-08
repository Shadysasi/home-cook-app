import { Link } from 'react-router-dom';
import useCart from '../store/cartStore.js';

const MenuCard = ({ product }) => {
  const addToCart = useCart(state => state.addToCart);

  return (
    <div 
      className="group bg-gray-100 dark:bg-[#1F1D2B] p-6 rounded-2xl hover:bg-orange-500 dark:hover:bg-orange-500 transition-all duration-300"
    >
      <div className="relative mb-4">
        <Link to={`/product/${product._id}`}>
          <img 
            src={product.image} 
            alt={product.title} 
            className="mx-auto w-full h-40 object-cover rounded-lg"
          />
        </Link>
        <span className="absolute -top-3.5 -left-4 bg-orange-500 text-white group-hover:bg-black text-xs px-2 py-1 rounded-md">
          {product.category}
        </span>
      </div>
      <Link to={`/product/${product._id}`} className="block">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors duration-300 line-clamp-1">
          {product.title}
        </h3>
      </Link>
      <div className="flex justify-between items-center mb-3">
        <div className="text-sm text-gray-600 dark:text-gray-300 group-hover:text-white">
          {product.rating.rate} ★ ({product.rating.count})
        </div>
        <p className="text-lg font-bold text-orange-500 group-hover:text-white transition-colors duration-300">
          ₹{product.price.toFixed(2)}
        </p>
      </div>
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-black transition duration-300 group-hover:bg-black"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default MenuCard;