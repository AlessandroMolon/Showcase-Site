import Card from "./components/Card"

function App() {
  return (
    <>
    <img className="titolo" src="./public/yughiohTitle.png" alt="titolo" />
    <h1>La mia collezzione di Draghi:</h1>
    {/* CREA MENU CHE FA SCEGLEIRE TIPO DI DRAGO E AGGIUNGERLO COME PREFERITO IN CARD */}
    <div className="container">
    <Card
        title="Stardust Dragon"
        img="https://m.media-amazon.com/images/I/51vDY6-mSVL.jpg"
        info={[
          "Tipo: Drago / Synchro / Effetto",
          "Attributo: VENTO",
          "Livello: ⭐⭐⭐⭐⭐⭐⭐⭐",
          "ATK/DEF: 2500 / 2000",
        ]}
        />
        <Card
            title="Divine Dragon Lord Felgrand"
            img="https://preview.redd.it/what-are-some-of-the-coolest-looking-dragon-monsters-in-v0-rv0tnfze3zib1.jpeg?width=320&crop=smart&auto=webp&s=5dbcb966d0f926d2bd60f4d118466f761c74ced3"
            info={[
              "Tipo: Drago / Effetto",
              "Attributo: LUCE",
              "Livello: ⭐⭐⭐⭐⭐⭐⭐⭐",
              "ATK/DEF: 2800 / 2800",
            ]}
            />
    <Card
        title="Blue-Eyes Ultimate Spirit Dragon"
        img="https://i.redd.it/is-2025-the-year-of-dragons-v0-xj1xusybww7e1.jpg?width=813&format=pjpg&auto=webp&s=bdcb1a1fda6b15a7da91e597de00df9434ea2d05"
        info={[
          "Tipo: Fusione / Effetto",
          "Attributo: LUCE",
          "Livello: ⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐",
          "ATK/DEF: 3500 / 4000",
        ]}
        />
        <Card
            title="Blaze, Supreme Ruler of Dragons"
            img="https://cdnx.jumpseller.com/deckscards/image/49669365/BLTR-EN045_700x700.jpeg?1721758073"
            info={[
              "Tipo: Macchina / Effetto",
              "Attributo: FUOCO",
              "Livello: ⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐",
              "ATK/DEF: 28000 / 1800",
            ]}
            />
    <Card
        title="Dwarf Star Dragon Planeter"
        img="https://preview.redd.it/what-are-some-of-the-coolest-looking-dragon-monsters-in-v0-39r3plsfj1jb1.png?width=300&format=png&auto=webp&s=a285faf42cb59d79f06132339f111b00b44ee951"
        info={[
          "Tipo: Drago / Effetto",
          "Attributo: LUCE",
          "Livello: ⭐⭐⭐⭐",
          "ATK/DEF: 1700 / 1200",
        ]}
        />
    <Card
        title="Cyber Dragon Beyond"
        img="https://i.pinimg.com/564x/fc/91/17/fc9117578f332b5f232c4f95a99a2cd3.jpg"
        info={[
          "Tipo: Macchina / Fusione / Effetto",
          "Attributo: LUCE",
          "Livello: ⭐⭐⭐⭐⭐⭐⭐⭐",
          "ATK/DEF: 3000 / 2800",
        ]}
        />
    <Card
        title="Blue-Eyes Chaos Dark Dragon"
        img="https://i.redd.it/blue-eyes-custom-support-cards-v0-ra72wtzsr1sb1.png?width=694&format=png&auto=webp&s=07d0d856c6b7a3457c8a012f82314386a8467143"
        info={[
          "Tipo: Macchina / Fusione / Effetto",
          "Attributo: LUCE",
          "Livello: ⭐⭐⭐⭐⭐⭐⭐⭐⭐",
          "ATK/DEF: 4000 / 0",
        ]}
        />
      <Card
          title="Victory Dragon"
          img="https://preview.redd.it/what-are-some-of-the-coolest-looking-dragon-monsters-in-v0-d9o70gwl41jb1.jpeg?width=640&crop=smart&auto=webp&s=695fcda74363a8a093a4f5ccd1676583fa4f17ca"
          info={[
            "Tipo: Drago / Effetto",
            "Attributo: TERRA",
            "Livello: ⭐⭐⭐⭐⭐⭐⭐⭐",
            "ATK/DEF: 2400 / 3000",
          ]}
          />
      </div>
    </>

  )
}

export default App
