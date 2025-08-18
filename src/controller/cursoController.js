import * as curso from '../Repositorios/repository.js';
import express from 'express'
const api = express()
api.use(express.json())

//Desenhos
//Consultar Desenhos

api.get('/desenho', async(req,resp)=>{
  let registros=await curso.mostrarcurso();
  resp.send(registros);
})

//Adicionar Desenhos
api.post('/desenho', async(req,resp)=>{
  let desenhonovo=req.body;

  let id=await curso.inserirdesenho(desenhonovo);
  resp.send({novoid: id});
})

export default api;