import { useState, useEffect } from 'react';
import Lektion from './components/Lektion.jsx';
export default function App() {
  const [data, setData] = useState(null);
  const [fel, setFel] = useState('');
  useEffect(() => {
    async function hamtaData() {
      try {
        const svar = await fetch('./SANDQUIST_checkpoint2.json');
        if (!svar.ok) throw new Error('Kunde inte hämta filen');
        setData(await svar.json());
      } catch (error) { setFel(error.message); }
    }
    hamtaData();
  }, []);
  if (fel) return <main className="app"><p>{fel}</p></main>;
  if (!data) return <main className="app"><p>Hämtar lektioner...</p></main>;
  return <main className="app">
    <header className="sidhuvud">
      <div className="toppmeny">
        <span className="logotyp">MiVo<span aria-hidden="true">✳</span></span>
        <span className="toppetikett">DIN SPANSKA STUDIO</span>
        <span className="utgava">01 / 01</span>
      </div>

      <div className="hero">
        <div className="herotext">
          <p className="overrubrik">LÄR DIG SPANSKA, ETT ORD I TAGET</p>
          <h1>{data.app.split(" ")[0]}<br /><em>{data.app.split(" ").slice(1).join(" ")}</em></h1>
          <p className="introduktion">Lär dig spanska på ett enkelt sätt. <span>{data.sprak.fran} → {data.sprak.till}</span></p>
          <a className="hopplank" href="#formular-rubrik">
            Börja samla ord!
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="heroillustration" aria-hidden="true">
          <span className="illustrationstext">¡HOLA!</span>
        </div>
      </div>
    </header>
    <div className="innehall">

      
      <section className="panel formularkort" aria-labelledby="formular-rubrik">
        <div className="sektionshuvud">
          <span className="sektionsnummer">01 / SKAPA</span>
          <span className="dekoration" aria-hidden="true">✳</span>
        </div>

        <h2 id="formular-rubrik">Ett nytt <em>ord?</em></h2>
        <p className="sektionstext">Skriv in ett spanskt ord och vad det betyder på svenska.</p>

        <form id="glosformular">
          <div className="faltgrupp">
            <div className="falt">
              <label htmlFor="spanska">Spanska</label>
              <input
                id="spanska"
                name="spanska"
                type="text"
                placeholder="t.ex. mariposa"
                maxLength="80"
                autoComplete="off"
                required />
            </div>

            <div className="falt">
              <label htmlFor="svenska">Svenska</label>
              <input
                id="svenska"
                name="svenska"
                type="text"
                placeholder="t.ex. fjäril"
                maxLength="80"
                autoComplete="off"
                required />
            </div>
          </div>

          <div className="formularknappar">
            <button className="knapp knapp-primar" id="spara-knapp" type="button" disabled>
              Lägg till glosa
              <span aria-hidden="true">＋</span>
            </button>

            <button className="knapp knapp-sekundar dold" id="avbryt-knapp" type="button">
              Avbryt redigering
            </button>
          </div>
        </form>
      </section>

      
      <section className="panel glossektion" aria-labelledby="lista-rubrik">
        <div className="sektionshuvud">
          <span className="sektionsnummer">02 / DIN SAMLING</span>
        </div>

        <div className="listtitel">
          <h2 id="lista-rubrik">Mina <em>glosor</em></h2>
          <span id="antal" className="antal">0</span>
        </div>

        <div className="sokruta">
          <label className="visuellt-dold" htmlFor="sok">Sök bland glosor</label>
          <span aria-hidden="true">⌕</span>
          <input
            id="sok" disabled
            type="search"
            placeholder="Sök bland dina ord"
            autoComplete="off" />
        </div>

        <div className="tabellhuvud" aria-hidden="true">
          <span>SPANSKA</span>
          <span>SVENSKA</span>
          <span>ÄNDRA</span>
        </div>

        <ul id="gloslista" className="gloslista" aria-live="polite"></ul>
        <p id="tom-lista" className="tom-lista">Du har inga egna glosor ännu.</p>
      </section>
    </div>
      <div id="lektioner"><div className="sektionshuvud"><span className="sektionsnummer">03 / LÄR DIG SPANSKA</span></div><h2>Dina <em>lektioner.</em></h2><p className="sektionstext">Utforska glosor och övningar från A1 till A2.</p>
    {data.nivaer.map(niva => <section className="niva" key={niva.kod}>
      <h2>{niva.kod} – {niva.namn}</h2>
      <div className="lektionsgrid">
      {niva.lektioner.map(lektion => <Lektion key={lektion.id} lektion={lektion} sprak={data.sprak} />)}
      </div>
    </section>)}
    </div>
    <footer><span>MI VOCABULARIO © 2026</span><span>POCO A POCO</span></footer>
  </main>;
}
