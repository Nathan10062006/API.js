import * as repofuncionario from '../Repositorios/funcionarRepository.js';


//Funcionarios
//consultar funcionarios
api.get('/funcionario',async(req,resp) => {
  let registros = await repofuncionario.listarfuncionarios();
  resp.send(registros);
})

//adicionar funcionarios
api.post('/funcionario', async(req,resp)=>{
  let registros= req.body;

  let id = await repofuncionario.inserirfuncionario(registros);
  resp.send({novoid: id});
})