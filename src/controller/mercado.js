import * as repomercado from "../Repositorios/mercadoRepository.js";
import express from 'express'
const api = express()
api.use(express.json())

//Mercado
//Consultar Mercado

api.get('/padaria/:id', async(req, resp)=>{
let id = Number(req.params.id)
let registros = await repomercado.mostrarId(id);
resp.send(registros);
}
)
api.get('/Atacadao',async(req,resp) => {
  let registros = await repomercado.listarmercado();
  resp.send(registros);
})

//Adicionar Mercado

api.post('/carrefour', async(req,resp)=>{
  let supermercado = req.body;

  let id = await adicionarmercado(supermercado);
  resp.send({novoid: id});
})

export default api;