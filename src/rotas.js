import carrosController from '../src/controller/carros.js'
import cursoController from '../src/controller/cursoController.js'
import pizzasController from '../src/controller/pizzas.js'
import hospitalController from '../src/controller/hospital.js'
import estadosController from '../src/controller/estados.js';
import funcionariosController from '../src/controller/Funcionarios.js'
import tenisController from '../src/controller/tenis.js';
import mercadoController  from '../src/controller/mercado.js';
import funcionarController from '../src/controller/Funcionarios.js';
import seriesController from '../src/controller/series.js';


//import alunoController from './controller/alunoController.js'


export function adicionarRotas(api) {
  api.use(carrosController);
  api.use(cursoController);
  api.use(estadosController);
  api.use(pizzasController);
  api.use(hospitalController);
  api.use(funcionariosController);
  api.use(tenisController);
  api.use(mercadoController);
  api.use(funcionarController);
  api.use(seriesController);
}

