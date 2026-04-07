// classe para organização da interface

export class TarefaView{
    constructor(){
        this.tarefaInput = document.getElementById(this.tarefaInput); // entrada da nova tarefa
        this.addTarefaBtn = document.getElementById("addTarefaBtn");
        this.listaTarefas = document.getElementById("listaTarefas");
        this.mensagem = document.getElementById("mensagem");
    }

    getTarefaInputValue(){
        return this.tarefaInput.value.trim();
        // pega o valor do input
    }

    clearInput(){
        this.tarefaInput.value = "";
        // limpa o campo do Input 
    }

    showMensagem(texto){
        this.mensagem.textContent = texto;
    }

    clearMensagem(){
        this.mensagem;textContent = "";
    }

    // método para renderizar a tarefa na tela
    renderTarefa(tarefas, atualizar, remover){
        // limpar a lista de tarefas
        this.listaTarefas.innerHTML = "";
        tarefas.forEach(tarefa => {
            const li = document.createElement("li");

            if (tarefa.completed){
                li.classList.add("completed"); // risca a tarefa se estiver completa
            }

            const span = document.createElement("span");
            span.textContent = tarefa.titulo;

            const action = document.createElement("div");
            action.classList.add("action");

            // criar um btn para add a tarefa (li)
            const atualizaBtn = document.createElement("button");
            atualizaBtn.textContent = tarefa.completed ? "Desfazer" : "Concluir"; // operador ternário
            atualizaBtn.addEventListener("click", () => atualizar(tarefa.id));

            // criar o botão para remover
            const removerBtn = document.createElement("button");
            removerBtn.textContent= "Remover";
            removerBtn.addEventListener("click", () => remover(tarefa.id));

            // adicionando os btn a lista de tarefas pra cada tarefa
            action.appendChild(atualizaBtn);
            action.appendChild(removerBtn);

            // Adicionando elementos no li
            li.appendChild(span);
            li.appendChild(action);

            // adicionando a lista a ul
            this.listaTarefas.appendChild(li);
        });
    }
}

/* Pega elementos do html
le um valor do input
limpa o input
mostra mensagem
renderiza a lista de tarefas */