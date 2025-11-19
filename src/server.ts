import express from "express"
import helmet from "helmet"
import path from "path"
import router from "./routes"

//istanciar do express
const server = express()

server.use(helmet())//protege o backend http
server.use(express.json()) //habilitar leitura
server.use(express.urlencoded({ extended: true}))//acessos a arquivos estáticos
server.use(express.static(path.join(__dirname, "../public")))



//iniciar o servidor
server.listen(3000, () => {
    console.log("Servidor está rodando no link http://localhost:3000/")
})