import './App.css';
import Header from './components/Header';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Order from './pages/Order';
import Booking from './pages/Booking';
import Membership from './pages/Membership';
import Offers from './pages/Offers';
import Admin from './pages/Admin';
import { CartProvider } from './components/CartContext';
import { useUser } from './components/UserContext';

function App() {
  const { user } = useUser();
  return (
    <Router>
      <CartProvider>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/order" element={<Order />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/admin" element={user && user.role === 'admin' ? <Admin /> : <Navigate to="/" replace />} />
          </Routes>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;