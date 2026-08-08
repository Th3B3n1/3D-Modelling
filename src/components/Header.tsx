import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <header className={isSticky ? 'clone stick' : ''}>
      <nav className="clear">
        <div className="logo">
          <Link 
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <span>3D Modellezés</span>
          </Link>
        </div>
        <div className="navigation-items">
          {isHome ? (
            <>
              <div className="item2">
                <a href="#section2">
                  <span>Mi az a modellezés?</span>
                </a>
              </div>
              <div className="item3">
                <a href="#section3">
                  <span>Ki kezdhet bele modellezésbe?</span>
                </a>
              </div>
              <div className="item4">
                <a href="#section4">
                  <span>Mi szükséges a modellezés megtanulásához?</span>
                </a>
              </div>
            </>
          ) : (
            <div className="item1" style={{ paddingRight: '40px', display: 'flex' }}>
              <Link 
                to="/" 
                className="icon-btn" 
                title="Vissza a főoldalra" 
                style={{ textDecoration: 'none', width: '32px', height: '32px', fontSize: '18px' }}
              >
                ←
              </Link>
            </div>
          )}
          <div className="item5">
            <hr />
          </div>
          <div className="socialbutton1">
            <a href="#"><span></span></a>
          </div>
          <div className="socialbutton2">
            <a href="#"><span></span></a>
          </div>
          <div className="socialbutton3">
            <a href="#"><span></span></a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
