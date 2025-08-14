import { Conection } from "../Conection.js";    

export async function mostrartenis(){
    const comando= "select * from tenis";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirtenis(tenisnovo){
    const comando= "insert into tenis(marca, cor, tamanho, cano_alto, preco, data_fabricado) values;"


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