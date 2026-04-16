import { Tarefa } from "../model/Tarefa.mjs";
import { TarefaService } from "../service/TarefaService.mjs";

const svc = new TarefaService();

export function listarTarefas() {
    return svc.buscarTodas();
}

export function renderizarTarefas() {
    const lista = listarTarefas();
    const tbody = document.getElementById('tbl-tarefas');

    if(lista.length === 0){
        tbody.innerHTML = `<tr><td colspan="3" class="text-center text-muted">Nenhuma missão no momento. Descanse!</td></tr>`;
        return;
    }

    tbody.innerHTML = lista.map(t => `
        <tr>
            <td style="${t.concluida ? 'text-decoration: line-through; color: gray;' : ''}">${t.descricao}</td>
            <td>${t.concluida ? 'Sim' : 'Não'}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="editarTarefa('${t.id}')">Editar</button>
                <button class="btn btn-sm btn-outline-success me-1" onclick="alternarConclusao('${t.id}')">
                    ${t.concluida ? 'Reabrir' : 'Concluir'}
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="removerTarefa('${t.id}')">Excluir</button>
            </td>
        </tr>
    `).join('');
}

export function adicionarTarefa(form) {
    const dados = Object.fromEntries(new FormData(form));
    
    // Trava de segurança extra para não salvar itens vazios ou undefined
    if (!dados.descricao || !dados.descricao.trim()) return;

    const idParaEditar = form.dataset.editId;
    const tarefas = listarTarefas();

    if (idParaEditar) {
        // Lógica de Atualização (Update)
        const index = tarefas.findIndex(t => t.id === String(idParaEditar));
        if (index !== -1) {
            tarefas[index].descricao = dados.descricao;
        }
        delete form.dataset.editId; 
    } else {
        // Lógica de Criação (Create)
        const novaTarefa = new Tarefa({ descricao: dados.descricao });
        tarefas.push(novaTarefa);
    }

    svc.salvarTodas(tarefas);
    form.reset();
    renderizarTarefas();
}

export function editarTarefa(id) {
    const tarefas = listarTarefas();
    const tarefa = tarefas.find(t => t.id === String(id));
    
    if (tarefa) {
        const form = document.querySelector('form');
        form.descricao.value = tarefa.descricao; 
        form.dataset.editId = id; 
        form.descricao.focus();
    }
}

export function alternarConclusao(id) {
    const tarefas = listarTarefas();
    const index = tarefas.findIndex(t => t.id === String(id));
    
    if (index !== -1) {
        tarefas[index].concluida = !tarefas[index].concluida;
        svc.salvarTodas(tarefas); 
        renderizarTarefas();
    }
}

export function removerTarefa(id){
    if (!confirm('Deseja cancelar esta missão permanentemente?')) return;
    
    let tarefas = listarTarefas();
    tarefas = tarefas.filter(t => t.id !== String(id));
    svc.salvarTodas(tarefas);
    renderizarTarefas();
}