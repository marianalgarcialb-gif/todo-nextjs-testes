import GerenciadorTarefas from "@/components/GerenciadorTarefas";
import { tarefasIniciais } from "@/data/tarefas";
import styles from "./page.module.css";

export default function Page() {
    return (
        <main className={styles.pagina}>
            <h1>Lista de tarefas</h1>
            <GerenciadorTarefas tarefas={tarefasIniciais} />
        </main>
    );
}
