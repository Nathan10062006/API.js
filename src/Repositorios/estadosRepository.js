import { Conection } from "../Conection.js";    

export async function listarEstados(){
    const comando= "select * from Estados";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirEstados(estadosnovo){
    const comando= `insert into Estados(nm_estado, nm_capital, qtd_populacao, nm_sigla, nr_ddd, nr_PIB, bt_litoraneo, dt_fundacao) 
        values (?,?,?,?,?,?,?,?);
    `


const [T]= await Conection.query(comando,[
    estadosnovo.nm_estado,
    estadosnovo.nm_capital,
    estadosnovo.qtd_populacao,
    estadosnovo.nm_sigla,
    estadosnovo.nr_ddd,
    estadosnovo.nr_PIB,
    estadosnovo.bt_litoraneo,
    estadosnovo.dt_fundacao
])
return T.insertid;

}