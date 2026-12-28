"use client";

import { useState } from "react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";
import type { Tarefa } from "@/types/Tarefa";
import NovaTarefa from "./NovaTarefa";
import ListaTarefas from "./ListaTarefas";
import styles from "./tarefas.module.css";

type GerenciadorTarefasProps = {
    tarefas: Tarefa[];
};

export default function GerenciadorTarefas({ tarefas }: GerenciadorTarefasProps) {
    const [lista, setLista] = useState(tarefas);
    const total = useContadorDeTarefas(lista);

    function adicionarTarefa(texto: string) {
        const descricao = texto.trim();
        if (!descricao) return;

        const novaTarefa = { id: crypto.randomUUID(), texto: descricao };
        setLista((anteriores) => [...anteriores, novaTarefa]);
    }

    return (
        <>
            <NovaTarefa onAdicionar={adicionarTarefa} />
            <p className={styles.contador} role="status">
                Total de tarefas: <strong>{total}</strong>
            </p>
            <ListaTarefas tarefas={lista} />
        </>
    );
}
