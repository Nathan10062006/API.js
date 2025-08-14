import { Conection } from "../Conection.js";    

export async function listarSeries(){
    const comando= "select * from Estados";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirSeries(Seriesnovo){
    const comando= `insert into series(titulo, ano_lancamento, genero, temporadas, criador, avaliacao) 
        values (?,?,?,?,?,?,);
    `


const [T]= await Conection.query(comando,[
    Seriesnovo.titulo,
    Seriesnovo.ano_lancamento,
    Seriesnovo.genero,
    Seriesnovo.temporadas,
    Seriesnovo.criador,
    Seriesnovo.avaliacao,
   
])
return T.insertid;

}