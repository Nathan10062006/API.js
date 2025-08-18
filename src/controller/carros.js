import * as repoCarros from '../Repositorios/carrosRepository.js'
import express from 'express'
const api = express()
api.use(express.json())

//Carros
//Consultar Carros

api.get('/carros', async(req,resp)=>{
  let registros=await repoCarros.mostrarCarros();
  resp.send(registros);
})

//Adicionar Carros
api.post('/carros', async(req,resp)=>{
  let meutenis=req.body;

  let id=await repoCarros.inserirCarros(meutenis);
  resp.send({novoid: id});
})

export default api;