import * as repofuncionario from '../Repositorios/funcionarRepository.js';
import express from 'express'
const api = express()
api.use(express.json())

//Funcionarios
//consultar Funcionarios
api.get('/funcionario',async(req,resp) => {
  let registros = await repofuncionario.listarfuncionarios();
  resp.send(registros);
})

//adicionar Funcionarios
api.post('/funcionario', async(req,resp)=>{
  let registros= req.body;

  let id = await repofuncionario.inserirfuncionario(registros);
  resp.send({novoid: id});
})

export default api;