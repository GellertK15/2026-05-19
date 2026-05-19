import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";

const DEMO_MODE = true;

function UjKolcsonzes() {
  const [searchParams] = useSearchParams();

  const [autok, setAutok] = useState([]);
  const [ugyfelek, setUgyfelek] = useState([]);
  const [kolcsonzohelyek, setKolcsonzohelyek] = useState([]);

  const [ugyfelNev, setUgyfelNev] = useState("");
  const [rendszam, setRendszam] = useState(searchParams.get("rendszam") || "");
  const [kolcsonzoId, setKolcsonzoId] = useState("");
  const [mettol, setMettol] = useState("");
  const [meddig, setMeddig] = useState("");

  const [uzenet, setUzenet] = useState("");
  const [hiba, setHiba] = useState("");

  useEffect(() => {
    api.get("/autok").then((res) => setAutok(res.data));
    api.get("/ugyfelek").then((res) => setUgyfelek(res.data));
    api.get("/kolcsonzohelyek").then((res) => setKolcsonzohelyek(res.data));
  }, []);

  async function kuldes(e) {
    e.preventDefault();
    setHiba("");
    setUzenet("");

    const auto = autok.find((a) => a.rendszam === rendszam);
    const ugyfel = ugyfelek.find(
      (u) => u.nev.toLowerCase() === ugyfelNev.toLowerCase(),
    );

    if (!ugyfelNev || !rendszam || !kolcsonzoId || !mettol || !meddig) {
      setHiba("Minden mező kitöltése kötelező.");
      return;
    }

    if (!auto) {
      setHiba("A kiválasztott autó nem található.");
      return;
    }

    if (!ugyfel) {
      setHiba("Ilyen nevű ügyfél nincs az adatbázisban.");
      return;
    }

    const adat = {
      auto_id: auto.id,
      kolcsonzo_id: Number(kolcsonzoId),
      ugyfel_id: ugyfel.id,
      mettol: mettol,
      meddig: meddig,
    };

    if (DEMO_MODE) {
      console.log("DEMO mód, nem küldjük el az adatbázisba:", adat);
      setUzenet("DEMO mód: az új kölcsönzés nem módosította az adatbázist.");
      return;
    }

    try {
      await api.post("/kolcsonzesek", adat);
      setUzenet("Új kölcsönzés sikeresen hozzáadva.");
    } catch {
      setHiba("Nem sikerült hozzáadni az új kölcsönzést.");
    }
  }

  return (
    <>
      <h2 className="mb-4">Új kölcsönzés</h2>

      {DEMO_MODE && (
        <div className="alert alert-info">
          DEMO mód aktív: a POST kérés nem módosítja az adatbázist.
        </div>
      )}

      {hiba && <div className="alert alert-danger">{hiba}</div>}
      {uzenet && <div className="alert alert-success">{uzenet}</div>}

      <form onSubmit={kuldes} className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label">Ügyfél neve</label>
          <input
            type="text"
            className="form-control"
            value={ugyfelNev}
            onChange={(e) => setUgyfelNev(e.target.value)}
            placeholder="Pl.: Kovács János"
          />
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label">Autó kiválasztása</label>
          <select
            className="form-select"
            value={rendszam}
            onChange={(e) => setRendszam(e.target.value)}
          >
            <option value="">Válassz autót...</option>
            {autok.map((auto) => (
              <option key={auto.id} value={auto.rendszam}>
                {auto.rendszam} - {auto.automarka} {auto.automodell}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label">Telephely</label>
          <select
            className="form-select"
            value={kolcsonzoId}
            onChange={(e) => setKolcsonzoId(e.target.value)}
          >
            <option value="">Válassz telephelyet...</option>
            {kolcsonzohelyek.map((hely) => (
              <option key={hely.id} value={hely.id}>
                {hely.nev} - {hely.varos}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-3">
          <label className="form-label">Kölcsönzés kezdete</label>
          <input
            type="date"
            className="form-control"
            value={mettol}
            onChange={(e) => setMettol(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-3">
          <label className="form-label">Kölcsönzés vége</label>
          <input
            type="date"
            className="form-control"
            value={meddig}
            onChange={(e) => setMeddig(e.target.value)}
          />
        </div>

        <div className="col-12">
          <button className="btn btn-success" type="submit">
            Kölcsönzés mentése
          </button>
        </div>
      </form>
    </>
  );
}

export default UjKolcsonzes;
