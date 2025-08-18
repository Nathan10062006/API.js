import { Conection } from "../Conection.js";    

export async function listarmercado(){
    const comando= "select * from itens";
    const[registros]= await Conection.query(comando)
    return registros;
}

export async function adicionarmercado(sondao){
    const comando = `insert into itens(nm_mercado,st_setor, pt_produto,bt_estoque, pr_preço,mc_marca) 
    values(?,?,?,?,?,?)`


const [M]= await Conection.query(comando,[
    sondao.nm_mercado,
    sondao.st_setor,
    sondao.pt_produto,
    sondao.bt_estoque,
    sondao.pr_preco,
    sondao.mc_marca
])
return M.insertid;

}

export async function mostrarId(id){
    const comando = `
    select * 
    from itens 
    where id_mercado = ?`;
    const[registros] = await Conection.query(comando, [id])
    return registros;
}