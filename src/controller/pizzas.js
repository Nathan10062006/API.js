import * as repopizzas from '../Repositorios/pizzasRepository.js';
import express from 'express'
const api = express()
api.use(express.json())

//Pizzas

//Consultar Pizzas

api.get('/Pizza',async(req,resp) => {
  let registros = await repopizzas.listarpizzas();
  resp.send(registros);
})

//Adicionar Pizzas
api.post('/Pizza', async(req,resp)=>{
  let registros= req.body;

  let id = await repopizzas.inserirpizzas(registros);
  resp.send({novoid: id});
}) 
export default api;