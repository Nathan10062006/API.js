
import * as repoCarros from '../Repositorios/carrosRepository'

//Carros
//Consultar carros

api.get('/carros', async(req,resp)=>{
  let registros=await mostrarCarros();
  resp.send(registros);
})

//Adicionar carros
api.post('/carros', async(req,resp)=>{
  let meutenis=req.body;

  let id=await inserirCarros(meutenis);
  resp.send({novoid: id});
})