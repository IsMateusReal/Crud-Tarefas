const KEY = 'tarefas_data';

export class TarefaService {
    buscarTodas() {
        const dados = localStorage.getItem(KEY);
        return dados ? JSON.parse(dados) : [];
    }

    salvarTodas(tarefas) {
        localStorage.setItem(KEY, JSON.stringify(tarefas));
    }
}