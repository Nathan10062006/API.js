import * as repohospital from '../Repositorios/hospitalRepository.js';
import express from 'express'
const api = express()
api.use(express.json())

//Hospital
//Consultar Hospital
api.get('/clinica', async(req,resp)=>{
  let registros=await repohospital.listarhospital();
  resp.send(registros);
})

//Adicionar Hospital
api.post('/clinicai', async(req,resp)=>{
  let ah=req.body;

  let id=await repohospital.Inserirhospital(ah);
  resp.send({novoid: id});
})

export default api;