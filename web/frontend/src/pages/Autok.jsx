import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Autok() {
  const [autok, setAutok] = useState([]);
  const [hiba, setHiba] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/autok")
      .then((res) => setAutok(res.data))
      .catch(() => setHiba("Nem sikerült betölteni az autókat."));
  }, []);

  return (
    <>
      <h2 className="mb-4">Autók</h2>

      {hiba && <div className="alert alert-danger">{hiba}</div>}

      <div className="row g-4">
        {autok.map((auto) => (
          <div className="col-12 col-md-6 col-lg-4" key={auto.id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">
                  {auto.automarka} {auto.automodell}
                </h5>

                <p className="card-text mb-1">
                  <strong>Rendszám:</strong> {auto.rendszam}
                </p>

                <p className="card-text mb-1">
                  <strong>Típus:</strong> {auto.autotipus}
                </p>

                <p className="card-text">
                  <strong>Napi díj:</strong> {auto.napi_dij} Ft
                </p>

                <button
                  className="btn btn-primary w-100"
                  onClick={() =>
                    navigate(`/uj-kolcsonzes?rendszam=${auto.rendszam}`)
                  }
                >
                  Kölcsönzés
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Autok;
