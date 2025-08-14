import { Conection } from "../Conection.js";    

export async function mostrarCarros(){
    const comando= "select * from Carros";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirCarros(Carrosnovo){
    const comando= "insert into Carros(id, Valor, Placa, modelo, ano_fabricacao, cor, ar_condicionado) values;"


const [T]= await Conection.query(comando,[
    tenisnovo.marca,
    tenisnovo.cor,
    tenisnovo.tamanho,
    tenisnovo.cano_alto,
    tenisnovo.preco,
    tenisnovo.data_fabricado
])
return T.insertid;

}