import { Conection } from "../Conection.js";    

export async function listarTimes(){
    const comando= "select * from times_futebol";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirTimes(timesnovo){
    const comando= `insert into times_futebol(nome, cidade, estado, pais, ano_fundacao, estadio, capacidade_estadio, tecnico, liga) 
        values (?,?,?,?,?,?,?,?,?);
    `


const [T]= await Conection.query(comando,[
    timesnovo.nome,
    timesnovo.cidade,
    timesnovo.estado,
    timesnovo.pais,
    timesnovo.ano_fundacao,
    timesnovo.estadio,
    timesnovo.capacidade_estadio,
    timesnovo.tecnico,
    timesnovo.liga

])
return T.insertid;

}