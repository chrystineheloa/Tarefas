const { createApp } = Vue;

createApp({
    data() {
        return {
            novaTarefa: '',
            tarefas: [],
            proximoId: 1,
            filtroAtual: 'todas',
            tarefaEditando: null,
            textoEdicao: ''
        }
    },
    mounted() {
        const salvas = localStorage.getItem('tarefas');
        if (salvas) {
            this.tarefas = JSON.parse(salvas);
            if (this.tarefas.length > 0) {
                this.proximoId = Math.max(...this.tarefas.map(t => t.id)) + 1;
            }
        }
    },
    computed: {
        tarefasFiltradas() {
            if (this.filtroAtual === 'pendentes') {
                return this.tarefas.filter(t => !t.concluida);
            }
            if (this.filtroAtual === 'concluidas') {
                return this.tarefas.filter(t => t.concluida);
            }
            return this.tarefas;
        },
        totalTarefas() {
            return this.tarefas.length;
        },
        tarefasConcluidas() {
            return this.tarefas.filter(t => t.concluida).length;
        },
        tarefasPendentes() {
            return this.tarefas.filter(t => !t.concluida).length;
        }
    },
    methods: {
        adicionar() {
            if (this.novaTarefa.trim() === '') {
                return;
            }

            this.tarefas.push({
                id: this.proximoId,
                texto: this.novaTarefa,
                concluida: false
            });

            this.proximoId++;
            this.novaTarefa = '';
            this.salvarTarefas();
        },
        deletar(id) {
            this.tarefas = this.tarefas.filter(t => t.id !== id);
            this.salvarTarefas();
        },
        editarTarefa(tarefa) {
            this.tarefaEditando = tarefa.id;
            this.textoEdicao = tarefa.texto;
        },
        salvarEdicao() {
            const tarefa = this.tarefas.find(t => t.id === this.tarefaEditando);
            if (tarefa && this.textoEdicao.trim() !== '') {
                tarefa.texto = this.textoEdicao;
                this.tarefaEditando = null;
                this.textoEdicao = '';
                this.salvarTarefas();
            }
        },
        cancelarEdicao() {
            this.tarefaEditando = null;
            this.textoEdicao = '';
        },
        limparTudo() {
            if (confirm('Tem certeza que quer deletar TODAS as tarefas?')) {
                this.tarefas = [];
                this.salvarTarefas();
            }
        },
        salvarTarefas() {
            localStorage.setItem('tarefas', JSON.stringify(this.tarefas));
        }

    }
}).mount('#app');