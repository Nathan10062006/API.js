import { Conection } from "../Conection.js";    

export async function listarhospital(){
    const comando= "select * from Hospital";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function Inserirhospital(clinica){
    const comando = `insert into Hospital (nm_paciente, nm_medico, nm_doenca, nm_hospital, ds_hospital, dt_consulta, bt_curado) 
    values(?,?,?,?,?,?,?)`

const [H]= await Conection.query(comando,[
    clinica.nm_paciente,
    clinica.nm_medico,
    clinica.nm_doenca,
    clinica.nm_hospital,
    clinica.ds_hospital,
    clinica.dt_consulta,
    clinica.bt_curado
])
return H.insertId;

}