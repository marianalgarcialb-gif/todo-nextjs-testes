import { render, screen, within } from "@testing-library/react";
import ListaTarefas from "@/components/ListaTarefas";
import type { Tarefa } from "@/types/Tarefa";

describe("ListaTarefas", () => {
    it("exibe cada tarefa recebida como um item da lista", () => {
        const tarefas: Tarefa[] = [
            { id: "1", texto: "Lavar os legumes" },
            { id: "2", texto: "Preparar a salada" },
        ];

        render(<ListaTarefas tarefas={tarefas} />);

        const lista = within(screen.getByRole("list"));
        expect(lista.getAllByRole("listitem")).toHaveLength(2);
        expect(lista.getByText("Lavar os legumes")).toBeVisible();
        expect(lista.getByText("Preparar a salada")).toBeVisible();
    });

    it("informa que nenhuma tarefa foi cadastrada quando a lista está vazia", () => {
        const tarefas: Tarefa[] = [];

        render(<ListaTarefas tarefas={tarefas} />);

        expect(screen.getByText("Nenhuma tarefa cadastrada.")).toBeVisible();
        expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
});
