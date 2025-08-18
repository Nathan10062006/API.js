import * as repotenis from '../Repositorios/tenisRepository.js'
import express from 'express'
const api = express()
api.use(express.json())

//Tenis

//Consultar Tenis;
api.get('/tenis', async(req,resp)=>{
  let registros=await repotenis.mostrartenis();
  resp.send(registros);
})

//Adicionar Tenis
api.post('/tenis', async(req,resp)=>{
  let meutenis=req.body;

  let id=await repotenis.inserirtenis(meutenis);
  resp.send({novoid: id});
})

export default api;