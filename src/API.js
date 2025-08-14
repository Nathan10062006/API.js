import * as controller from '../rotas.js';

import * as tenis from './Repositorios/tenisRepository.js';

import *  as repomercado  from './Repositorios/mercadoRepository.js';
import express from 'express'
import * as repofuncionario from './Repositorios/funcionarRepository.js';


import * as reposeries from './Repositorios/seriesRepository.js';

const api = express();
api.use(express.json()); // permite o uso de BODY






api.listen(5011, ()=> console.log('API subiu'))

