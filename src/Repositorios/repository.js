import { Conection } from "../Conection.js";    

export async function mostrarcurso(){
    const comando= "select * from animados";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirdesenho(desenhonovo){
    const comando= "insert into animados(nome, episodios, temporada, protagonista, duracao) values(?,?,?,?,?)"


const [N]= await Conection.query(comando,[
    desenhonovo.nome,
    desenhonovo.episodios,
    desenhonovo.temporada,
    desenhonovo.protagonista,
    desenhonovo.duracao
])
return N.insertid;

}