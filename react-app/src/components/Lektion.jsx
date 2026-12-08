export default function Lektion({ lektion, sprak }) {
  const ovning = lektion.ovning;
  return <article className="panel lektionskort">
    <h3>{lektion.ordning}. {lektion.titel}</h3>
    <p>{lektion.kategori}</p>
    {lektion.glosor.map(glosa => <div className="glosa" key={glosa.id}>
      <strong>{glosa[sprak.till]} – {glosa[sprak.fran]}</strong>
      <small>{glosa.ordklass}</small>
      <p>{glosa.exempel[sprak.till]}<br />{glosa.exempel[sprak.fran]}</p>
    </div>)}
    <div className="ovning">
      <h4>Övning – {ovning.typ === 'flerval' ? 'Flerval' : 'Översättning'}</h4>
      <p>{ovning.fraga}</p>
      {ovning.typ === 'flerval' ? <>
        <div className="svarsalternativ">{ovning.alternativ.map((alternativ, index) => <label key={index}><input type="radio" name={"svar-" + lektion.id} /> {alternativ}</label>)}</div>
        <details><summary>Visa facit</summary><p>{ovning.alternativ[ovning.rattSvar]}</p></details>
      </> : <><input className="oversattningsfalt" aria-label="Din översättning" placeholder="Skriv din översättning" /><details><summary>Visa facit</summary><p>{ovning.rattSvar}</p></details></>}
      <button className="knapp knapp-primar" disabled>Kontrollera svar</button>
    </div>
    <details>
      <summary>Lektionsinformation</summary>
      <p>Lektionsnummer: {lektion.id}</p>
      <p>Startstatus: {lektion.tillganglig ? 'Tillgänglig' : 'Låst'}</p>
      {lektion.glosor.map(glosa => (
        <p key={glosa.id}>
          {glosa[sprak.till]} – ID {glosa.id}
        </p>
      ))}
    </details>
  </article>;
}