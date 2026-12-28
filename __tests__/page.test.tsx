import { fireEvent, render, screen, within } from "@testing-library/react";
import Page from "@/app/page";

function adicionarTarefa(texto: string) {
    const campo = screen.getByLabelText("Descrição da tarefa");
    fireEvent.change(campo, { target: { value: texto } });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));
}

describe("Página da lista de tarefas", () => {
    it("exibe o título principal Lista de tarefas", () => {
        render(<Page />);

        const titulo = screen.getByRole("heading", { level: 1, name: "Lista de tarefas" });
        expect(titulo).toBeVisible();
    });

    it("exibe as três tarefas iniciais na lista", () => {
        render(<Page />);

        const lista = within(screen.getByRole("list"));
        expect(lista.getAllByRole("listitem")).toHaveLength(3);
        expect(lista.getByText("Ir no Mercado")).toBeVisible();
        expect(lista.getByText("Pagar conta energia")).toBeVisible();
        expect(lista.getByText("Levar cachorro no vet")).toBeVisible();
    });

    it("informa o total inicial de três tarefas", () => {
        render(<Page />);

        expect(screen.getByRole("status")).toHaveTextContent(/^Total de tarefas: 3$/);
    });

    it("exibe na lista a tarefa enviada pelo formulário", () => {
        render(<Page />);

        adicionarTarefa("Servir o jantar");

        const lista = within(screen.getByRole("list"));
        expect(lista.getByText("Servir o jantar")).toBeVisible();
    });

    it("atualiza o contador e mantém as tarefas anteriores ao adicionar a quarta", () => {
        render(<Page />);

        adicionarTarefa("Lavar a louça");

        expect(screen.getByRole("status")).toHaveTextContent(/^Total de tarefas: 4$/);
        const itens = screen.getAllByRole("listitem");
        expect(itens).toHaveLength(4);
        expect(itens.map((item) => item.textContent)).toEqual(
            expect.arrayContaining(["Ir no Mercado", "Pagar conta energia", "Levar cachorro no vet", "Lavar a louça"])
        );
    });
});
