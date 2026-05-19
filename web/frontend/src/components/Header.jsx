import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/autok">
            🚗 Autókölcsönző Kft.
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMenu">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/autok">
                  Autók
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/kolcsonzesek">
                  Kölcsönzések
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/uj-kolcsonzes">
                  Új kölcsönzés
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="bg-light py-4 border-bottom">
        <div className="container">
          <h1 className="h3 mb-1">Autókölcsönzés webes alkalmazás</h1>
          <p className="mb-0 text-muted">
            Autók, kölcsönzések és új foglalások kezelése
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
