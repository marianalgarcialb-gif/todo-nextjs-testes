import { useState, type FormEvent } from "react";
import styles from "./tarefas.module.css";

type NovaTarefaProps = {
    onAdicionar: (texto: string) => void;
};

export default function NovaTarefa({ onAdicionar }: NovaTarefaProps) {
    const [texto, setTexto] = useState("");

    function enviar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();
        const descricao = texto.trim();
        if (!descricao) return;

        onAdicionar(descricao);
        setTexto("");
    }

    return (
        <form className={styles.formulario} onSubmit={enviar}>
            <label htmlFor="descricao">Descrição da tarefa</label>
            <input
                id="descricao"
                value={texto}
                onChange={(evento) => setTexto(evento.target.value)}
                placeholder="Ex.: Preparar a mesa"
                required
                pattern=".*\S.*"
                title="Digite pelo menos um caractere que não seja espaço."
            />
            <button type="submit">Adicionar</button>
        </form>
    );
}
