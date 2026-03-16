import { Produto } from '../model/Produto';

export interface ProdutoRepository {

    //CRUD 
    AdicionarProduto(produto: Produto): void;//criar, cadastrar.  CREATE DO CRUD
    listarProdutos(): void;
    buscarProdutoPorId(produto: Produto): void;
    modificarPedido(produto : Produto): void;
    deletarProdutoDoCarrinho(produto : Produto): void;



}