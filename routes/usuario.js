const express = require("express")
const router = express.Router();
const fs = require("fs");
const path = require("path");
const filePath = path.join(__dirname, "../datos_usuario.json");
let Datos = require("../datos_usuario.json");

router.get("/usuario", (req,res) =>{
    try{
        
        res.json(Datos);
    } catch(err){
        res.status(500).json({message: "No se obtuvieron los datos"})
    }
});

router.post("/usuario", (req,res)=>{
    try{
        const { nombre, fecha_nacimiento, mail, pass} = req.body;

         if(!nombre || !fecha_nacimiento || !mail || !pass){
            return res.status(400).json({ message: "Faltan campos obligatorios" });
        }

        const nuevoId = Datos.usuarios.length > 0
            ? Datos.usuarios[Datos.usuarios.length - 1].id + 1
            : 1;

        const nuevoUsuario = {
            id: nuevoId,
            nombre,
            fecha_nacimiento,
            mail,
            pass
        };

        Datos.usuarios.push(nuevoUsuario);

        fs.writeFileSync(filePath, JSON.stringify(Datos, null, 2));

        res.status(201).json(nuevoUsuario);

    }catch(err){
        res.status(500).json({message: "Error al crear usuario"})
    }
})

module.exports = router;