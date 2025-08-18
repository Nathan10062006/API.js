import * as repoestados from '../Repositorios/estadosRepository.js';
import express from 'express'
const api = express()
api.use(express.json())

//Estados
//consultar Estados
api.get('/Estado',async(req,resp) => {
  let registros = await repoestados.listarEstados();
  resp.send(registros);
})

//Adicionar Estados
api.post('/Estado', async(req,resp)=>{
  let registros= req.body;

  let id = await repoestados.inserirEstados(registros);
  resp.send({novoid: id});
})  

export default api;