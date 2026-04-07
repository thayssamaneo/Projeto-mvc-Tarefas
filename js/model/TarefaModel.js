// A base da estrutura do aplicativo
// é a classe responsável pela modelagem de dados

// sera utilizada em outras partes do código
// classe exportável
export class TarefaModel{
    constructor(){
        this.tarefas = [];
        this.currentId = 1;
    }

    // métodos
    addTarefa(titulo){
        const newTarefa = {
         id: this.currentId++,
         titulo: titulo,
         completed: false   
        }; // coleção
        this.tarefas.push(newTarefa); // adicionando a tarefa ao vetor
    }

    getTarefas(){
        return this.tarefas;
    }; // busca todas as tarefas

    atualizarTarefa(id){
        const tarefa = this.tarefas.find(tarefa => tarefa.id === id);
        if (tarefa){
            tarefa.completed = !this.tarefas.completed // inverte o valor da booleana
        }
    }

    removeTarefa(id){
        this.tarefas = this.tarefas.filter(tarefa => tarefa.id !== id);
        // está reescrevendo o vetor sem a tarefa do id selecionado
    }
}

/* O que foi feito?
Criamos a lista de tarefas
gera um id automatico para a tarefa
adiciona tarefa
busca as tarefas no vetor
altera a tarefa 
remove a tarefa*/