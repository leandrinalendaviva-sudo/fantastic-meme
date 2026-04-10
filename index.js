require("dotenv").config();

const express = require("express");
const cors = require("cors");


const app = express();
app.use(cors());

const PORT = process.env.port || 3000

app.get('/', (req, res)=>{
 res.send("servidor rodando localmente")

})
//AQUI É PARA RODAR O SERVIDOR
app.listen(PORT,()=>{
    console.group(`rodando em http://localhost:${PORT}`)
})

app.get ('/info', (req, res)=>{

res.json({

escola:  process.env.ESCOLA,
curso:   process.env.CURSO,
professor: process.env.PROFESSOR,
ambiente: process.env.AMBIENTE,


})
})

app.get('/alunos', (req, res)=>{
res.json(
[
{ nome: "kauan"},
{ nome: "felpe"},
{ nome: "fusca"}


]
)


})
