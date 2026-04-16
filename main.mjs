import { renderizarTarefas, adicionarTarefa, editarTarefa, alternarConclusao, removerTarefa } from './controller/TarefaController.mjs';


Object.assign(window, {
    adicionarTarefa,
    editarTarefa,
    alternarConclusao,
    removerTarefa
});


document.addEventListener('DOMContentLoaded', renderizarTarefas);