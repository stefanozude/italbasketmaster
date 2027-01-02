/* Video ItalBasket Master — aggiungi un oggetto per ogni nuovo video (il primo è quello in evidenza) */
window.VIDEOS = [
  {
    id: "buon2027",
    home: true,   /* sta solo nello slider della home: togli questa riga per farlo comparire nella sezione Video */
    title: "Band of Brothers: buon 2027",
    tag: "Auguri",
    date: "Gennaio 2027",
    duration: "1:06",
    src: "video/buon-2027.mp4",
    poster: "img/buon-2027.jpg",
    mobile: { src: "video/buon-2027-m.mp4", poster: "img/buon-2027.jpg" },
    text: "Tre bronzi, poi l'oro di Atene. Anno nuovo, traguardi nuovi."
  },
  {
    id: "auguri2026",
    title: "Tutti in maglione: gli auguri della squadra",
    tag: "Auguri",
    date: "Natale 2026",
    duration: "0:35",
    src: "video/auguri-2026.mp4",
    poster: "img/auguri-2026.jpg",
    mobile: { src: "video/auguri-2026-m.mp4", poster: "img/auguri-2026-m.jpg", vertical: true },
    text: "Buon Natale e buon 2027 a chi ci segue, a chi ci sostiene e a chi gioca con noi."
  },
  {
    title: "Road to Munich: si riparte da Livorno",
    tag: "Reel",
    date: "Ottobre 2026",
    duration: "0:34",
    src: "video/road-to-munich.mp4",
    poster: "video/road-to-munich.jpg",
    vertical: true,
    text: "Dall'oro di Atene 2026 al FIBA Masters Open di München 2027. Il viaggio riparte dal raduno di Livorno, sabato 7 novembre alla Palestra Gemini. Grazie a tutti i nostri partner."
  }
];
