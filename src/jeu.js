import { useState } from "react";


export default function Jeu(props){

    const [play,setplay] = useState({
        face: null,
        count: 0,
        end: false
    });

    const jouer = () => {
        const f = Math.floor(Math.random() * 6 + 1);
        if (f === props.cache) {
            setplay({ face: f, count: play.count + 1, end: true });
        } else {
            setplay({ face: f, count: play.count + 1, end: false });
        }
    };

    const init = () => {
        setplay({ face: null, count: 0, end: false });
    };



    return(
        <div style={{textAlign:'center'}}>
        <img src= {play.face==null?"init.PNG":`face${play.face}.PNG`} alt="Dé" />
        <h2>jeu de Dé</h2>
        <p>face: {play.face} </p>
        <p>Nombre d'essais: {play.count} </p>
        {
            play.end?
            <>
            <p>Bravo</p><button onClick={init}>Rejouer</button>
            </>
            :<button onClick={jouer}>Jouer</button>
        }
        
      </div>
    );

    }
