import { useState } from 'react';
import { RiMenuFill, RiAccountCircleLine, RiShoppingCartFill, RiCloseLine, RiLogoutCircleRLine } from "react-icons/ri";
import { Link, useNavigate } from 'react-router-dom';
import CartIcon from './CartIcon';
import logo from "../assets/img/logo.png";
import { useAuthStore } from '../store/authStore';

const Header = () => {
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { isAuthenticated, logout} = useAuthStore()
  const navigate = useNavigate()

  // Toggle functions
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  

  // Logout function
  const handleLogout = () => {
    logout()
    navigate('/auth')
  };

  return (
    <header className="top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to='/' className='flex items-center gap-2'>
          <img src={logo} alt='Logo' className='h-10' />
          <h2 className='text-2xl font-bold text-orange-500'>HomeCookry</h2>
        </Link>

        {/* Mobile menu button */}
        <button 
          className="md:hidden w-10 h-10 flex items-center justify-center text-gray-700"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <RiCloseLine size={25} /> : (<RiMenuFill/>)}
        </button>

        {/* Navigation bar */}
        <nav className="hidden md:flex space-x-8 font-medium">
          <Link to="/" className="hover:text-orange-400 transition">
            Home
          </Link>
          <Link to="/products/all" className="hover:text-orange-400 transition">
            Menu
          </Link>
          <Link to="/about" className="hover:text-orange-400 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-orange-400 transition">
            Contact Us
          </Link>
        </nav>

        {/* Utility Icons */}
        <div className="hidden md:flex items-center space-x-6">

          {/* Account */}
          <div className="relative">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-primary transition-colors"
                title="Logout"
              >
                <RiLogoutCircleRLine size={25} />
              </button>
            ) : (
              <Link
                to='/login'
                className="w-10 h-10 flex items-center justify-center text-gray-700 hover:text-primary transition-colors"
                title="Account"
              >
                <RiAccountCircleLine size={25} />
              </Link>
            )}
          </div>

          {/* Cart */}
          <CartIcon/>        
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="container flex flex-col mx-auto px-4 py-3 space-y-3">
            <Link to="/" className="hover:text-orange-400 transition">
              Home
            </Link>
            <Link to="/products/all" className="hover:text-orange-400 transition">
              Menu
            </Link>
            <Link to="/about" className="hover:text-orange-400 transition">
              About
            </Link>
            <Link to="/contact" className="hover:text-orange-400 transition">
              Contact Us
            </Link>
            
            {/* Mobile utility buttons */}
            <div className="flex flex-col space-x-4 space-y-3">
              {isAuthenticated ? (
                <button 
                  onClick={handleLogout}
                  className="flex items-center text-gray-700"
                >
                  <RiLogoutCircleRLine size={20} className="mr-2" />
                  Logout
                </button>
              ) : (
                <Link to='/login' className="flex items-center text-gray-700">
                  <RiAccountCircleLine size={20} className="mr-2" />
                  Account
                </Link>
              )}
              <Link to='/cart' className="flex items-center text-gray-700">
                <RiShoppingCartFill size={20} className="mr-2" />
                Cart
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;