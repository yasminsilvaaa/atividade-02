import express from "express"


const router = express.Router()

router.post("/:id", (req, res) => {
    console.log(req.params) //mostrar parametros recebidos
    res.json({ nome: "teclado XYZ", preco: 90})
})
    

router.get("/", (req, res) => {//rota para enviar dados
    res.json({ produtos: [] })
})

export default router