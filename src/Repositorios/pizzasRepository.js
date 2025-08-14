import { Conection } from "../Conection.js";    

export async function listarpizzas(){
    const comando= "select * from pizzas";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirpizzas(pizzanovo){
    const comando= `insert into pizzas(nome, descricao, preco, tamanho, vegetariana, ingredientes, categoria) 
        values (?,?,?,?,?,?,?);
    `


const [T]= await Conection.query(comando,[
    pizzanovo.nome,
    pizzanovo.descricao,
    pizzanovo.preco,
    pizzanovo.tamanho,
    pizzanovo.vegetariana,
    pizzanovo.ingredientes,
    pizzanovo.categoria

])
return T.insertid;

}