import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    
    private catalogo: Array<Produto> = new Array<Produto>();
    private numero: number = 0;

    //CRUD

    AdicionarProduto(produto: Produto): void {
        try {
            if (produto.preco <= 0)
                throw new Error("O preço deve ser maior que zero!");
            if (produto.quantidade <= 0)
                throw new Error("A quantidade deve ser maior que zero!");

            this.catalogo.push(produto);
            console.log("\nProduto '" + produto.nome + "' adicionado ao carrinho com sucesso!");

        } catch (error: any) {
            console.log("\nErro ao adicionar produto: " + error.message);
        }
    }

    listarProdutos(): void {
        try {
            if (this.catalogo.length === 0)
                throw new Error("\nO carrinho está vazio!");

            console.log("\n===== PRODUTOS NO CARRINHO =====");
            for (let produto of this.catalogo) {
                produto.visualizar();
            }

        } catch (error: any) {
            console.log("\nErro ao listar produtos: " + error.message);
        }
    }

    buscarProdutoPorId(id: number): void {
        try {

            let buscaProduto = this.buscarNoArray(id);

            if (buscaProduto == null)
                throw new Error("Produto com ID " + id + " não encontrado no carrinho!");

            buscaProduto.visualizar();

        } catch (error: any) {
            console.log("\nErro ao buscar produto: " + error.message);
        }
    }

    modificarPedido(produto: Produto): void {

    let busca = this.buscarNoArray(produto.id);

    if (busca == null) {
        console.log("\nProduto com ID " + produto.id + " não encontrado no carrinho!");
        return;
    }

    if (produto.quantidade <= 0) {
        console.log("\nA quantidade deve ser maior que zero!");
        return;
    }
    busca.quantidade = produto.quantidade;

    console.log("\nQuantidade do produto '" + busca.nome +
        "' atualizada para " + busca.quantidade + " unidade(s)!");
    }

    deletarProdutoDoCarrinho(id: number): void {
        
            let busca = this.buscarNoArray(id);

            if (busca == null){
                console.log("Produto com ID " + id + " não encontrado no carrinho!");
                return;
            }
            this.catalogo.splice(this.catalogo.indexOf(busca), 1);
            console.log("\nProduto '" + busca.nome + "' removido do carrinho com sucesso!");
        }

    // FIM DO CRUD

    public buscarNoArray(id: number): Produto | null {
        for (let produto of this.catalogo) {
            if (produto.id === id) return produto;
        }
        return null;
    }

}