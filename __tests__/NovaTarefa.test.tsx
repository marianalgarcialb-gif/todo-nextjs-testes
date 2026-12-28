import { fireEvent, render, screen } from "@testing-library/react";
import NovaTarefa from "@/components/NovaTarefa";

function prepararFormulario() {
    const onAdicionar = jest.fn();
    render(<NovaTarefa onAdicionar={onAdicionar} />);

    const campo = screen.getByLabelText<HTMLInputElement>("Descrição da tarefa");
    const botao = screen.getByRole("button", { name: "Adicionar" });
    return { campo, botao, onAdicionar };
}

describe("NovaTarefa", () => {
    it("exibe o campo de descrição e o botão Adicionar", () => {
        const { campo, botao } = prepararFormulario();

        expect(campo).toBeVisible();
        expect(botao).toBeVisible();
    });

    it("atualiza o valor do campo durante a digitação", () => {
        const { campo } = prepararFormulario();

        fireEvent.change(campo, { target: { value: "Servir" } });

        expect(campo).toHaveValue("Servir");
    });

    it("impede o envio de uma descrição vazia", () => {
        const { campo, onAdicionar } = prepararFormulario();

        fireEvent.submit(campo.form!);

        expect(onAdicionar).not.toHaveBeenCalled();
    });

    it("impede o envio de uma descrição contendo apenas espaços", () => {
        const { campo, onAdicionar } = prepararFormulario();

        fireEvent.change(campo, { target: { value: "   " } });
        fireEvent.submit(campo.form!);

        expect(onAdicionar).not.toHaveBeenCalled();
    });

    it("chama onAdicionar exatamente uma vez para uma descrição válida", () => {
        const { campo, botao, onAdicionar } = prepararFormulario();

        fireEvent.change(campo, { target: { value: "Servir" } });
        fireEvent.click(botao);

        expect(onAdicionar).toHaveBeenCalledTimes(1);
        expect(onAdicionar).toHaveBeenCalledWith("Servir");
    });

    it("remove os espaços das extremidades e preserva os internos", () => {
        const { campo, botao, onAdicionar } = prepararFormulario();

        fireEvent.change(campo, { target: { value: "  Preparar a mesa  " } });
        fireEvent.click(botao);

        expect(onAdicionar).toHaveBeenCalledWith("Preparar a mesa");
    });

    it("limpa o campo após o envio válido", () => {
        const { campo, botao } = prepararFormulario();

        fireEvent.change(campo, { target: { value: "Servir" } });
        fireEvent.click(botao);

        expect(campo).toHaveValue("");
    });
});
