import * as curso from '../Repositorios/repository.js';

api.get('/desenho', async(req,resp)=>{
  let registros=await mostrarcurso();
  resp.send(registros);
})

api.post('/desenho', async(req,resp)=>{
  let desenhonovo=req.body;

  let id=await inserirdesenho(desenhonovo);
  resp.send({novoid: id});
})
