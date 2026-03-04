import { eq } from "drizzle-orm";
import { db } from "./index";
import { produto } from "./schemas";

export const buscarProdutosDoCliente = async (clienteId: number) => {
    
    try {
        const resultados = await db.select().from(produto).where(eq(produto.clienteId, clienteId));
        return resultados;
    } catch (error) {
        console.error("Erro ao buscar produtos:", error)
        return [];
    }
};

export const adicionarProdutoAoCliente = async (nome: string, preco: number, clienteId: number) => {
    try {
        const novoProduto = await db.insert(produto).values({
            nome,
            preco,
            clienteId,
        }).returning();
        return novoProduto;
    } catch (error) {
        console.error("Erro ao adicionar produto:", error)
        throw error
    }
};