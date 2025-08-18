import  * as reposeries from '../Repositorios/seriesRepository.js'
import express from 'express'
const api = express()
api.use(express.json())

// Series
//consultar Series
api.get('/Series',async(req,resp) => {
  let registros = await reposeries.listarSeries();
  resp.send(registros);
})

//Adicionar Series

api.post('/Series', async(req,resp)=>{
  let registros= req.body;

  let id = await reposeries.inserirSeries(registros);
  resp.send({novoid: id});
})  
export default api;
