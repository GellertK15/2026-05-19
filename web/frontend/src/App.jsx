import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Autok from "./pages/Autok";
import Kolcsonzesek from "./pages/Kolcsonzesek";
import UjKolcsonzes from "./pages/UjKolcsonzes";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="container my-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Navigate to="/autok" />} />
          <Route path="/autok" element={<Autok />} />
          <Route path="/kolcsonzesek" element={<Kolcsonzesek />} />
          <Route path="/uj-kolcsonzes" element={<UjKolcsonzes />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
