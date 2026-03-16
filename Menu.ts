import readlinesync = require('readline-sync');


export function main() {
    
    let opcao: number;

        //desde a experiêncoia do cliente comprador:
    while (true) {
        let opcao: number;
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
            console.log('Obrigado por comprar conosco! Volte sempre!');

            sobre(); 
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log('\n\nAdicionar novo produto ao carrinho\n\n');

                keyPress();
                break;

            case 2:
                console.log('\n\nVer catálogo de prdutos\n\n');

                keyPress();
                break;

            case 3:
                console.log('\n\nBuscar produto por ID.\n\n');

                keyPress();
                break;

            case 4:
                console.log('\n\nModificar pedido.\n\n');

                keyPress();
                break;

            case 5:
                console.log('\n\nDeletar produto do carrinho.\n\n');

                keyPress();
                break;

            default:
                console.log('Opção inválida. Por favor, tente novamente.'); 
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


