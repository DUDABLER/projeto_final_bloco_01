import readlinesync = require('readline-sync');
import { Produto } from './src/model/Produto';
import { ProdutoHidratante } from './src/model/ProdutoHidratante';
import { ProdutoController } from './src/controller/ProdutoController';


export function main() {

    const carrinho: ProdutoController = new ProdutoController();

    
    let opcao: number;

        //desde a experiência do cliente comprador:
    while (true) {
        
        console.log('\n*******************************************************');
        console.log('       MENU DE COMRPAS CERES NATURAL COSMÉTICOS        ');
        console.log('*******************************************************');
        console.log('                                                       ');
        console.log('        1 - Adicionar novo produto ao carrinho         ');
        console.log('        2 - Ver catálogo de prdutos                    ');
        console.log('        3 - Buscar produto por ID.                     ');
        console.log('        4 - Modificar pedido                           ');
        console.log('        5 - Deletar produto do carrinho                ');
        console.log('        6 - Finalizar compra e sair                    ');
        console.log('                                                       ');
        console.log('*******************************************************');
        console.log('                                                       ');
        console.log('*******************************************************');
    

        console.log('Digite a opção desejada: ');
        opcao = readlinesync.questionInt(" ");

        if (opcao === 6) {
            console.log('\nObrigado por comprar conosco! Volte sempre!');

            sobre(); 
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log('\n\nAdicionar novo produto ao carrinho\n\n');
                
                console.log('Digite o ID do produto: ');
                const id = readlinesync.questionInt(" ");

                console.log('Digite o nome do produto: ');
                const nome = readlinesync.question(" ");

                console.log("Digite o preço do produto (R$): ");
                const preco = readlinesync.questionInt(" ");

                console.log("Digite a quantidade do produto que deseja adicionar ao carrinho (uds): ");
                const quantidade = readlinesync.questionInt(" ");

                console.log("Digite a cateforia (ex: Labial, Corporal, Capilar): ");
                const categoria = readlinesync.question(" ");

                const novoProduto = new ProdutoHidratante(id, nome, preco, quantidade, categoria);
                carrinho.AdicionarProduto (novoProduto);

                keyPress();
                break;

            case 2:
                console.log('\n\nVer catálogo de prdutos\n\n');
                carrinho.listarProdutos();

                keyPress();
                break;

            case 3:
                console.log('\n\nBuscar produto por ID.\n\n');
                console.log('Digite o ID do produto que deseja buscar: ');
                const idBusca = readlinesync.questionInt(" ");
                carrinho.buscarProdutoPorId(idBusca);
                keyPress();
                break;

            case 4:
                console.log('\n\n Modificar quantidade do pedido \n');

                console.log('Digite o ID do produto que deseja modificar: ');
                const idModif = readlinesync.questionInt(" ");

                const existe = carrinho.buscarNoArray(idModif);

                if (existe != null) {
                    console.log("Produto encontrado: " + existe.nome);
                    console.log("Quantidade atual: " + existe.quantidade + " unidade(s)");
                    console.log("\nDigite a nova quantidade: ");
                    const quantNova = readlinesync.questionInt(" ");

                    existe.quantidade = quantNova; 
                    console.log("\nQuantidade atualizada para " + quantNova + " unidade(s)!");
                } else {
                    console.log('\nProduto com ID ' + idModif + ' não encontrado!');
                }

                keyPress();
                break;

            case 5:
                console.log('\n\nDeletar produto do carrinho.\n\n');

                console.log('Digite o ID do produto que deseja remover: ');
                const idDel = readlinesync.questionInt(" ");

                carrinho.buscarNoArray(idDel);

                keyPress();
                break;

            default:
                console.log('Opção inválida. Por favor, tente novamente.'); 
                keyPress();
                break;
        }
    }
}

export function sobre(): void {
    console.log("\n**************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("José Javier Obregon - joseo@genstudents.org");
    console.log("https://github.com/DUDABLER");
    console.log("**************************************");
}

function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}


main();


