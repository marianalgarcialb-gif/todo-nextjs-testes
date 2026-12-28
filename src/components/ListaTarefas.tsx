import type { Tarefa } from "@/types/Tarefa";
import styles from "./tarefas.module.css";

type ListaTarefasProps = {
    tarefas: Tarefa[];
};

export default function ListaTarefas({ tarefas }: ListaTarefasProps) {
    if (tarefas.length === 0) {
        return <p>Nenhuma tarefa cadastrada.</p>;
    }

    return (
        <ul className={styles.lista}>
            {tarefas.map((tarefa) => (
                <li key={tarefa.id}>{tarefa.texto}</li>
            ))}
        </ul>
    );
}
