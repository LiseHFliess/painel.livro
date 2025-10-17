document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidade de Adicionar Livro
    const form = document.getElementById('addBookForm');
    const tableBody = document.querySelector('.recent-activity tbody');
    const totalBooksP = document.querySelector('.total-books p');
    
    // Pega o valor atual de livros do card de métricas
    let totalBooks = parseInt(totalBooksP.textContent.trim());

    if (form) {
        form.addEventListener('submit', function(event) {
            // Previne o comportamento padrão de recarregar a página
            event.preventDefault(); 

            // 1. Captura os valores do formulário
            const titulo = document.getElementById('titulo').value;
            const autor = document.getElementById('autor').value;
            const genero = document.getElementById('genero').value;
            
            // 2. Cria a data de adição atual no formato DD/Mês/AAAA (ex: 17/Out/2025)
            const today = new Date();
            const day = today.getDate().toString().padStart(2, '0');
            const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
            const month = monthNames[today.getMonth()];
            const year = today.getFullYear();
            const dateAdded = `${day}/${month}/${year}`;

            // 3. Cria uma nova linha (tr) e suas células (td) para a tabela
            const newRow = tableBody.insertRow(0); // Insere a nova linha no topo
            
            const cellTitulo = newRow.insertCell(0);
            const cellAutor = newRow.insertCell(1);
            const cellGenero = newRow.insertCell(2);
            const cellDataAdicao = newRow.insertCell(3);
            const cellAcoes = newRow.insertCell(4);

            // 4. Preenche as células com os dados capturados
            cellTitulo.textContent = titulo;
            cellAutor.textContent = autor;
            cellGenero.textContent = genero;
            cellDataAdicao.textContent = dateAdded;
            cellAcoes.innerHTML = '<a href="#">Editar</a> | <a href="#">Excluir</a>'; 

            // 5. Atualiza a métrica de "Total de Livros"
            totalBooks += 1;
            totalBooksP.textContent = totalBooks;

            // 6. Limpa o formulário após a submissão
            form.reset(); 

            alert(`Livro "${titulo}" adicionado com sucesso!`);
        });
    }

    // 2. Funcionalidade básica de fechar/abrir o menu lateral (baseado no HTML fornecido)
    const navTrigger = document.getElementById('nav-trigger');
    const siteWrap = document.querySelector('.site-wrap');
    
    if (navTrigger && siteWrap) {
        navTrigger.addEventListener('change', () => {
            if (navTrigger.checked) {
                // Aqui você pode adicionar lógica para manipulação de classe/estilo
                // se o CSS não for totalmente suficiente para o controle de abertura.
                console.log('Menu aberto');
            } else {
                console.log('Menu fechado');
            }
        });
    }
});





















document.addEventListener('DOMContentLoaded', () => {
    // Referências dos elementos principais
    const form = document.getElementById('addBookForm');
    const tableBody = document.querySelector('.recent-activity tbody');
    const totalBooksP = document.querySelector('.total-books p');
    
    // Pega o valor atual de livros do card de métricas
    let totalBooks = parseInt(totalBooksP.textContent.trim());

    /**
     * FUNÇÃO PARA LIDAR COM A ADIÇÃO DE NOVO LIVRO
     */
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 

            // 1. Captura os valores do formulário
            const titulo = document.getElementById('titulo').value;
            const autor = document.getElementById('autor').value;
            const genero = document.getElementById('genero').value;
            
            // 2. Cria a data de adição atual no formato DD/Mês/AAAA
            const today = new Date();
            const day = today.getDate().toString().padStart(2, '0');
            const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
            const month = monthNames[today.getMonth()];
            const year = today.getFullYear();
            const dateAdded = `${day}/${month}/${year}`;

            // 3. Cria uma nova linha (tr) e suas células (td)
            const newRow = tableBody.insertRow(0); // Insere no topo
            
            const cellTitulo = newRow.insertCell(0);
            const cellAutor = newRow.insertCell(1);
            const cellGenero = newRow.insertCell(2);
            const cellDataAdicao = newRow.insertCell(3);
            const cellAcoes = newRow.insertCell(4);

            // 4. Preenche as células
            cellTitulo.textContent = titulo;
            cellAutor.textContent = autor;
            cellGenero.textContent = genero;
            cellDataAdicao.textContent = dateAdded;
            
            // 5. Adiciona links de Ações (com classes para o JS)
            cellAcoes.innerHTML = `
                <a href="#" class="action-edit">Editar</a> | 
                <a href="#" class="action-delete">Excluir</a>
            `;
            
            // 6. Atualiza a métrica
            totalBooks += 1;
            totalBooksP.textContent = totalBooks;

            // 7. Limpa o formulário e dá feedback
            form.reset(); 
            alert(`Livro "${titulo}" adicionado com sucesso!`);
        });
    }

    /**
     * FUNÇÃO PARA LIDAR COM AS AÇÕES DE EXCLUIR E EDITAR
     * Utiliza "Event Delegation" para capturar cliques em links criados dinamicamente.
     */
    tableBody.addEventListener('click', function(event) {
        // Previne o comportamento padrão do link
        event.preventDefault(); 

        const target = event.target;
        
        // Encontra a linha (tr) mais próxima do link clicado
        const row = target.closest('tr');

        if (!row) return; // Sai se não encontrar uma linha

        // AÇÃO: EXCLUIR
        if (target.classList.contains('action-delete')) {
            const titulo = row.cells[0].textContent; // Pega o título da primeira célula
            
            if (confirm(`Tem certeza que deseja EXCLUIR o livro "${titulo}"?`)) {
                // Remove a linha do DOM
                row.remove();
                
                // Atualiza a métrica (diminui 1)
                totalBooks -= 1;
                totalBooksP.textContent = totalBooks;
                
                alert(`Livro "${titulo}" excluído.`);
            }
        } 
        
        // AÇÃO: EDITAR
        else if (target.classList.contains('action-edit')) {
            // Pega os dados das primeiras 3 colunas (Título, Autor, Gênero)
            const cells = row.cells;
            const tituloAtual = cells[0].textContent;
            const autorAtual = cells[1].textContent;
            const generoAtual = cells[2].textContent;
            
            // Prompt para nova edição
            const novoTitulo = prompt("Editar Título:", tituloAtual);
            const novoAutor = prompt("Editar Autor:", autorAtual);
            const novoGenero = prompt("Editar Gênero:", generoAtual);

            // Verifica se o usuário não cancelou a edição e se os campos não estão vazios
            if (novoTitulo !== null && novoAutor !== null && novoGenero !== null && 
                novoTitulo.trim() !== '' && novoAutor.trim() !== '' && novoGenero.trim() !== '') {
                
                // Atualiza o conteúdo das células
                cells[0].textContent = novoTitulo;
                cells[1].textContent = novoAutor;
                cells[2].textContent = novoGenero;

                alert(`Livro "${tituloAtual}" editado com sucesso!`);
            } else if (novoTitulo !== null || novoAutor !== null || novoGenero !== null) {
                // Se o usuário clicou em OK mas deixou algum campo vazio
                 alert("Edição cancelada ou campos obrigatórios vazios.");
            }
        }
    });

    // 2. Funcionalidade básica de fechar/abrir o menu lateral (manter a compatibilidade)
    const navTrigger = document.getElementById('nav-trigger');
    
    if (navTrigger) {
        // Isso só observa, o CSS geralmente faz o trabalho de abertura/fechamento
        navTrigger.addEventListener('change', () => {
             console.log('Navegação Toggle: ' + (navTrigger.checked ? 'Aberta' : 'Fechada'));
        });
    }
});











document.addEventListener('DOMContentLoaded', () => {
    // Referências dos elementos principais
    const form = document.getElementById('addBookForm');
    const tableBody = document.querySelector('.recent-activity tbody');
    const totalBooksP = document.querySelector('.total-books p');

    // ==========================================================
    // INICIALIZAÇÃO CORRETA DO TOTAL DE LIVROS
    // ==========================================================
    
    // 1. Conta quantas linhas (livros) existem na tabela (<tbody>) no HTML
    let totalBooks = tableBody.rows.length;
    
    // 2. Atualiza o card de métrica com a contagem real
    totalBooksP.textContent = totalBooks; 

    // ==========================================================
    
    /**
     * FUNÇÃO PARA LIDAR COM A ADIÇÃO DE NOVO LIVRO
     */
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 

            // 1. Captura os valores do formulário
            const titulo = document.getElementById('titulo').value;
            const autor = document.getElementById('autor').value;
            const genero = document.getElementById('genero').value;
            
            // 2. Cria a data de adição
            const today = new Date();
            const day = today.getDate().toString().padStart(2, '0');
            const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
            const month = monthNames[today.getMonth()];
            const year = today.getFullYear();
            const dateAdded = `${day}/${month}/${year}`;

            // 3. Cria uma nova linha (tr) e suas células (td)
            const newRow = tableBody.insertRow(0); // Insere no topo
            
            const cellTitulo = newRow.insertCell(0);
            const cellAutor = newRow.insertCell(1);
            const cellGenero = newRow.insertCell(2);
            newRow.insertCell(3).textContent = dateAdded; // Célula Data de Adição
            const cellAcoes = newRow.insertCell(4);

            // 4. Preenche as células
            cellTitulo.textContent = titulo;
            cellAutor.textContent = autor;
            cellGenero.textContent = genero;
            
            // 5. Adiciona links de Ações
            cellAcoes.innerHTML = `
                <a href="#" class="action-edit">Editar</a> | 
                <a href="#" class="action-delete">Excluir</a>
            `;
            
            // 6. Atualiza a métrica DEPOIS de adicionar a linha
            totalBooks += 1;
            totalBooksP.textContent = totalBooks;

            // 7. Limpa o formulário e dá feedback
            form.reset(); 
            alert(`Livro "${titulo}" adicionado com sucesso!`);
        });
    }

    /**
     * FUNÇÃO PARA LIDAR COM AS AÇÕES DE EXCLUIR E EDITAR
     */
    tableBody.addEventListener('click', function(event) {
        event.preventDefault(); 

        const target = event.target;
        const row = target.closest('tr');

        if (!row) return; 

        // AÇÃO: EXCLUIR
        if (target.classList.contains('action-delete')) {
            const titulo = row.cells[0].textContent; 
            
            if (confirm(`Tem certeza que deseja EXCLUIR o livro "${titulo}"?`)) {
                // Remove a linha do DOM
                row.remove();
                
                // Atualiza a métrica (diminui 1) DEPOIS de excluir a linha
                totalBooks -= 1;
                totalBooksP.textContent = totalBooks;
                
                alert(`Livro "${titulo}" excluído.`);
            }
        } 
        
        // AÇÃO: EDITAR (A edição não altera o contador de livros)
        else if (target.classList.contains('action-edit')) {
            const cells = row.cells;
            const tituloAtual = cells[0].textContent;
            const autorAtual = cells[1].textContent;
            const generoAtual = cells[2].textContent;
            
            const novoTitulo = prompt("Editar Título:", tituloAtual);
            const novoAutor = prompt("Editar Autor:", autorAtual);
            const novoGenero = prompt("Editar Gênero:", generoAtual);

            if (novoTitulo !== null && novoAutor !== null && novoGenero !== null && 
                novoTitulo.trim() !== '' && novoAutor.trim() !== '' && novoGenero.trim() !== '') {
                
                cells[0].textContent = novoTitulo;
                cells[1].textContent = novoAutor;
                cells[2].textContent = novoGenero;

                alert(`Livro "${tituloAtual}" editado com sucesso!`);
            } else if (novoTitulo !== null || novoAutor !== null || novoGenero !== null) {
                 alert("Edição cancelada ou campos obrigatórios vazios.");
            }
        }
    });

    // Funcionalidade do Menu Lateral (opcional/compatibilidade)
    const navTrigger = document.getElementById('nav-trigger');
    if (navTrigger) {
        navTrigger.addEventListener('change', () => {
             console.log('Navegação Toggle: ' + (navTrigger.checked ? 'Aberta' : 'Fechada'));
        });
    }
});