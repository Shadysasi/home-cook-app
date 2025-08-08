import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import './App.css';
import Header from './components/Header';
import HomePages from "./pages/HomePages";
import FullCartPage from './pages/FullCartPage';
import MenuListingPage from "./pages/MenuListingPage";
import MenuDetailPage from './pages/MenuDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CheckOutPage from './pages/CheckOutPage';
import SignUp from './pages/Signup';
import SignIn from './pages/Signin';

function App() {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  // Initialize auth state on app load
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <Router>
      <div className='min-h-screen flex flex-col'>
        <Header />
        <main className="flex-grow">
          <Routes>    
            <Route path='/register' element={<SignUp/>} />
            <Route path='/login' element={<SignIn/>} />
            <Route path='/' element={<HomePages />} />
            <Route path='/products/:category' element={<MenuListingPage/>} />
            <Route path='/product/:id' element={<MenuDetailPage />} />
            <Route path='/cart' element={<FullCartPage />} />
            <Route path='/about' element={<AboutPage />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/checkout' element={<CheckOutPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;