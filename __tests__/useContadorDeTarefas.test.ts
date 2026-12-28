import { renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";
import type { Tarefa } from "@/types/Tarefa";

const tarefas: Tarefa[] = [
    { id: "1", texto: "Lavar" },
    { id: "2", texto: "Secar" },
    { id: "3", texto: "Guardar" },
];

describe("useContadorDeTarefas", () => {
    it("retorna zero para uma lista vazia", () => {
        const lista: Tarefa[] = [];

        const { result } = renderHook(() => useContadorDeTarefas(lista));

        expect(result.current).toBe(0);
    });

    it("retorna um para uma lista com uma tarefa", () => {
        const lista = [tarefas[0]];

        const { result } = renderHook(() => useContadorDeTarefas(lista));

        expect(result.current).toBe(1);
    });

    it("retorna três para uma lista com três tarefas", () => {
        const { result } = renderHook(() => useContadorDeTarefas(tarefas));

        expect(result.current).toBe(3);
    });

    it("atualiza o total de três para quatro ao receber uma nova lista", () => {
        const { result, rerender } = renderHook(useContadorDeTarefas, {
            initialProps: tarefas,
        });
        expect(result.current).toBe(3);

        rerender([...tarefas, { id: "4", texto: "Organizar" }]);

        expect(result.current).toBe(4);
    });
});
