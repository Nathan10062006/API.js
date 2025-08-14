import { Conection } from "../Conection.js";    

export async function listarTimes(){
    const comando= "select * from times_futebol";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirTimes(timesnovo){
    const comando= `insert into times_futebol(nome, cidade, estado, pais, ano_fundacao, estadio, capacidade_estadio, tecnico, liga) 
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