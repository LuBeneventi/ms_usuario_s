const express = require("express");
const app = express();
const cors = require('cors');
const routeUsuario = require("./routes/usuario");

app.use(cors()); // <- habilita CORS
app.use(express.json());

app.get('/', (req,res) => {
    res.send("Servidor Corriendo")
})

app.use('/api', routeUsuario)

app.listen(3000, () => {
    console.log("http://localhost:3000")
});