import * as repohospital from '../Repositorios/hospitalRepository.js';

//Mostrar hospital e hospitalN
api.get('/clinica', async(req,resp)=>{
  let registros=await repohospital.listarhospital();
  resp.send(registros);
})

api.post('/clinicai', async(req,resp)=>{
  let ah=req.body;

  let id=await repohospital.Inserirhospital(ah);
  resp.send({novoid: id});
})