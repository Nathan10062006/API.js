import * as repotenis from '../Repositorios/tenisRepository'

//Mostrando o caminho de tenis;
//http://localhost:5011/tenis
api.get('/tenis', async(req,resp)=>{
  let registros=await mostrartenis();
  resp.send(registros);
})

api.post('/tenis', async(req,resp)=>{
  let meutenis=req.body;

  let id=await inserirtenis(meutenis);
  resp.send({novoid: id});
})
