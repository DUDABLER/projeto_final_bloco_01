import { Produto } from "./Produto";

export class ProdutoHidratante extends Produto {
    
    private _categoria: string;

    constructor (id: number, nome: string, preco: number, 
        quantidade: number, categoria: string) {
            super(id, nome, preco, quantidade);
            this._categoria = categoria;
        }

        public get categoria() {
            return this._categoria;
        }

        public set categoria(categoria: string) { 
            this._categoria = categoria; 
        }

        public visualizar(): void{
            super.visualizar();
            console.log("Categoria: "+ this._categoria);
        }

}