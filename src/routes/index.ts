import express from "express"
import produtoRouter from "./produtos"
import voosRouter from "./voos"
import pingRouter from "./ping"

const router = express.Router()//criar o roteador

router.use("/ping", pingRouter )
router.use("")




router.get("/", (req, res) => {
   let nome: string = "jonh"
   let idade: number = 70
   res.json({ nome, idade})
})

export default router
