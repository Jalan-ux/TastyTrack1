import './Header.css';

function Header() {
  return (
    <header className="tt-header">
      <div className="tt-logo-nav">
        <img src="/logo.jpg" alt="TastyTrack Logo" className="tt-logo" />
        <nav className="tt-nav">
          <a href="/">Home</a>
          <a href="/menu">Menu</a>
          <a href="/order">Order</a>
          <a href="/booking">Booking</a>
          <a href="/membership">Membership</a>
          <a href="/offers">Offers</a>
        </nav>
      </div>
    </header>
  );
}

export default Header; 