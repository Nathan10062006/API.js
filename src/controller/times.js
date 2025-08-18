import * as repotimes from '../Repositorios/TimesRepository.js';
import express from 'express'
const api = express()
api.use(express.json())

// Times
//consultar Times
api.get('/times',async(req,resp) => {
  let registros = await repotimes.listarTimes();
  resp.send(registros);
})

//Adicionar Times

api.post('/times', async(req,resp)=>{
  let registros= req.body;

  let id = await repotimes.inserirTimes(registros);
  resp.send({novoid: id});
})  
export default api;