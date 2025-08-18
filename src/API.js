import { adicionarRotas } from './rotas.js';

import express from 'express'
const api = express();
api.use(express.json()); // permite o uso de BODY

adicionarRotas(api);

api.listen(5011, ()=> console.log('API subiu'))

