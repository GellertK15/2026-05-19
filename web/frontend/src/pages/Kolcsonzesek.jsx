import { useEffect, useState } from "react";
import api from "../api";

function Kolcsonzesek() {
  const [kolcsonzesek, setKolcsonzesek] = useState([]);
  const [szures, setSzures] = useState("");
  const [hiba, setHiba] = useState("");

  useEffect(() => {
    api
      .get("/kolcsonzesek")
      .then((res) => setKolcsonzesek(res.data))
      .catch(() => setHiba("Nem sikerült betölteni a kölcsönzéseket."));
  }, []);

  function napokSzama(mettol, meddig) {
    const kezd = new Date(mettol);
    const veg = new Date(meddig);
    return Math.round((veg - kezd) / (1000 * 60 * 60 * 24));
  }

  const szurtLista = kolcsonzesek.filter((k) =>
    k.ugyfel.toLowerCase().includes(szures.toLowerCase()),
  );

  return (
    <>
      <h2 className="mb-4">Kölcsönzések</h2>

      {hiba && <div className="alert alert-danger">{hiba}</div>}

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Szűrés ügyfél neve alapján..."
        value={szures}
        onChange={(e) => setSzures(e.target.value)}
      />

      <div className="row g-4">
        {szurtLista.map((k) => {
          const napok = napokSzama(k.mettol, k.meddig);
          const fizetendo = napok * k.napi_dij;

          return (
            <div className="col-12 col-md-6 col-lg-4" key={k.kolcsonzes_szama}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{k.ugyfel}</h5>

                  <p className="card-text mb-1">
                    <strong>Autó:</strong> {k.automarka} {k.automodell}
                  </p>

                  <p className="card-text mb-1">
                    <strong>Időtartam:</strong> {napok} nap
                  </p>

                  <p className="card-text mb-1">
                    <strong>Napi díj:</strong> {k.napi_dij} Ft
                  </p>

                  <p className="card-text">
                    <strong>Fizetendő:</strong> {fizetendo} Ft
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {szurtLista.length === 0 && !hiba && (
        <div className="alert alert-warning mt-4">Nincs ilyen kölcsönzés.</div>
      )}
    </>
  );
}

export default Kolcsonzesek;
