import { useState } from "react";

export default function JeuNombre() {
    const [mystere, setMystere] = useState(() => Math.floor(Math.random() * 10 + 1));
    const [essai, setEssai] = useState(0);
    const [valeur, setValeur] = useState("");
    const [message, setMessage] = useState("");
    const [gagne, setGagne] = useState(false);

    const handleChange = (e) => {
        setValeur(e.target.value);
    };

    const verifier = () => {
        const nombre = Number(valeur);
        if (!nombre || nombre < 1 || nombre > 10) {
            setMessage("Veuillez entrer un nombre entre 1 et 10.");
            return;
        }
        setEssai(essai + 1);
        if (nombre < mystere) {
            setMessage("Trop petit");
        } else if (nombre > mystere) {
            setMessage("Trop grand");
        } else {
            setMessage("Bravo Vous avez trouvé le nombre mystère !");
            setGagne(true);
        }
    };

    const reinitialiser = () => {
        setMystere(Math.floor(Math.random() * 10 + 1));
        setEssai(0);
        setValeur("");
        setMessage("");
        setGagne(false);
    };

    return (
        <div style={{ textAlign: "center" }}>
            <h1>Jeu des nombres</h1>
            <label>Entrez un nombre entre 1 et 10 :</label>
            <input
                type="number"
                min="1"
                max="10"
                value={valeur}
                onChange={handleChange}
                disabled={gagne}
                style={{ marginLeft: "10px" }}
            />
            <p>Nombre d'essais : {essai}</p>
            <p>{message}</p>
            {gagne ? (
                <button onClick={reinitialiser}>Rejouer</button>
            ) : (
                <button onClick={verifier}>Vérifier</button>
            )}
        </div>
    );
}