import { Conection } from "../Conection.js";    

export async function listarfuncionarios(){
    const comando= "select * from tb_Funcionario";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function inserirfuncionario(funcionarionovo){
    const comando= `insert into tb_Funcionario(vl_Salario, nm_Funcionario, ds_Cargo, Dt_Contratacao, nm_Setor) 
        values (?,?,?,?,?);
    `


const [T]= await Conection.query(comando,[
    funcionarionovo.vl_Salario,
    funcionarionovo.nm_Funcionario,
    funcionarionovo.ds_Cargo,
    funcionarionovo.Dt_Contratacao,
    funcionarionovo.nm_Setor

])
return T.insertid;

}