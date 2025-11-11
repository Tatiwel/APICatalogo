// Array para armazenar as mensagens
let messages = [];
let messageIdCounter = 1;

// Limite de caracteres para exibição
const MAX_CHARS = 50;

// Função para truncar texto
function truncateText(text, maxLength) {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + '...';
    }
    return text;
}

// Função para adicionar uma nova mensagem
function addMessage() {
    const input = document.getElementById('messageInput');
    const messageText = input.value.trim();
    
    if (messageText === '') {
        alert('Por favor, digite uma mensagem!');
        return;
    }
    
    const message = {
        id: messageIdCounter++,
        text: messageText,
        date: new Date().toLocaleString('pt-BR')
    };
    
    messages.push(message);
    input.value = '';
    renderMessages();
}

// Função para renderizar todas as mensagens
function renderMessages() {
    const grid = document.getElementById('messagesGrid');
    const noMessages = document.getElementById('noMessages');
    
    // Remove todas as linhas exceto o cabeçalho
    const rows = grid.querySelectorAll('.message-row');
    rows.forEach(row => row.remove());
    
    if (messages.length === 0) {
        noMessages.style.display = 'block';
        return;
    }
    
    noMessages.style.display = 'none';
    
    // Adiciona cada mensagem
    messages.forEach(message => {
        const row = document.createElement('div');
        row.className = 'message-row';
        
        const truncatedText = truncateText(message.text, MAX_CHARS);
        const needsTruncation = message.text.length > MAX_CHARS;
        
        row.innerHTML = `
            <div>${message.id}</div>
            <div>
                <span class="message-text ${needsTruncation ? 'truncated' : ''}" 
                      onclick="showMessagePreview(${message.id})"
                      title="${needsTruncation ? 'Clique para ver a mensagem completa' : ''}">
                    ${truncatedText}
                </span>
            </div>
            <div>${message.date}</div>
            <div class="message-action">
                <button class="btn-edit" onclick="editMessage(${message.id})" title="Editar">
                    <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </button>
                <button class="btn-delete" onclick="deleteMessage(${message.id})" title="Excluir">
                    <svg class="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
        `;
        
        grid.appendChild(row);
    });
}

// Função para exibir o preview da mensagem no modal
function showMessagePreview(messageId) {
    const message = messages.find(m => m.id === messageId);
    
    if (!message) return;
    
    const modal = document.getElementById('messageModal');
    const modalContent = document.getElementById('modalMessageContent');
    
    modalContent.textContent = message.text;
    modal.classList.add('active');
    
    // Adiciona evento para fechar ao clicar fora do modal
    modal.onclick = function(event) {
        if (event.target === modal) {
            closeModal();
        }
    };
}

// Função para fechar o modal
function closeModal() {
    const modal = document.getElementById('messageModal');
    modal.classList.remove('active');
    modal.onclick = null;
}

// Função para editar uma mensagem
function editMessage(messageId) {
    const message = messages.find(m => m.id === messageId);
    
    if (!message) return;
    
    const newText = prompt('Editar mensagem:', message.text);
    
    if (newText !== null && newText.trim() !== '') {
        message.text = newText.trim();
        message.date = new Date().toLocaleString('pt-BR') + ' (editado)';
        renderMessages();
    }
}

// Função para excluir uma mensagem
function deleteMessage(messageId) {
    if (confirm('Tem certeza que deseja excluir esta mensagem?')) {
        messages = messages.filter(m => m.id !== messageId);
        renderMessages();
    }
}

// Adiciona evento para pressionar Enter no campo de input
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('messageInput');
    
    input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addMessage();
        }
    });
    
    // Adiciona evento para fechar modal com tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
    
    // Adiciona algumas mensagens de exemplo
    addExampleMessages();
});

// Função para adicionar mensagens de exemplo
function addExampleMessages() {
    const examples = [
        'Mensagem curta',
        'Esta é uma mensagem um pouco mais longa que vai ser truncada com reticências no final para não quebrar o layout',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
        'Teste de responsividade',
        'Mensagem com texto muito longo: ' + 'A'.repeat(200)
    ];
    
    examples.forEach(text => {
        messages.push({
            id: messageIdCounter++,
            text: text,
            date: new Date().toLocaleString('pt-BR')
        });
    });
    
    renderMessages();
}
