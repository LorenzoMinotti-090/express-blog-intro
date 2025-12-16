import express from "express";

const app = express();
const port = 3000;

app.use(express.static("public"));

const posts = [
  {
    titolo: "Ciambellone",
    contenuto: "Ricetta del ciambellone.",
    immagine: "/images/ciambellone.jpeg",
    tags: ["dolci", "colazione"],
  },
  {
    titolo: "Cracker alla barbabietola",
    contenuto: "Cracker croccanti fatti in casa.",
    immagine: "/images/cracker_barbabietola.jpeg",
    tags: ["snack", "salato"],
  },
  {
    titolo: "Pane fritto dolce",
    contenuto: "Pane fritto dolce, semplice e veloce.",
    immagine: "/images/pane_fritto_dolce.jpeg",
    tags: ["dolci", "merenda"],
  },
  {
    titolo: "Pasta barbabietola",
    contenuto: "Pasta colorata alla barbabietola.",
    immagine: "/images/pasta_barbabietola.jpeg",
    tags: ["primi", "vegetariano"],
  },
  {
    titolo: "Torta paesana",
    contenuto: "Torta tradizionale della cucina italiana.",
    immagine: "/images/torta_paesana.jpeg",
    tags: ["dolci", "tradizione"],
  },
];

app.get("/bacheca", (req, res) => {
  res.json({
    count: posts.length,
    posts: posts,
  });
});


app.get("/", (req, res) => {
  res.send("Server del mio blog");
});

app.listen(port, () => {
  console.log("Server in ascolto sulla porta 3000");
});
