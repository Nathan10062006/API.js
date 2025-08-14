import carrosController from './routes/carros.js'
import cursoRotas from './routes/cursoController.js'
import pizzasRotas from './routes/pizzas.js'
import hospitalRotas from './routes/hospital.js'
import * as estadosRotas from './routes/estados.js';
import * as funcionariosRotas from './routes/Funcionarios.js'


//import alunoController from './controller/alunoController.js'


export function adicionarRotas(api) {
  api.use(carrosController);
  api.use(alunoController);
}