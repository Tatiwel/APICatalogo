# 🔧 Guia de Integração Rápida

## Para Integrar no Seu Projeto Existente

### Passo 1: Substituir os Arquivos CSS

```bash
# Substitua seus arquivos CSS pelos novos:
cp app.css /caminho/do/seu/projeto/styles/
cp global.css /caminho/do/seu/projeto/styles/
```

### Passo 2: Adicionar o Modal no HTML

Adicione este código no final do seu HTML, antes do `</body>`:

```html
<!-- Modal de Preview -->
<div id="messageModal" class="modal-overlay" style="display: none;" onclick="closeModal(event)">
    <div class="modal-content" onclick="event.stopPropagation()">
        <div class="modal-header">
            <h3>Message Preview</h3>
            <button class="modal-close" onclick="closeModal()">&times;</button>
        </div>
        <div class="modal-body" id="modalBody"></div>
    </div>
</div>
```

### Passo 3: Adicionar o JavaScript

Adicione estas funções no seu arquivo JavaScript:

```javascript
// Configuração
const MAX_CHARS = 50; // Ajuste conforme necessário

// Função para truncar texto
function truncateText(text, maxLength) {
    if (text.length > maxLength) {
        return text.substring(0, maxLength);
    }
    return text;
}

// Função para escapar HTML (segurança)
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Função para mostrar preview
function showMessagePreview(message) {
    const modal = document.getElementById('messageModal');
    const modalBody = document.getElementById('modalBody');
    
    // Decodifica HTML escapado
    const textarea = document.createElement('textarea');
    textarea.innerHTML = message;
    const decodedMessage = textarea.value;
    
    modalBody.textContent = decodedMessage;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Função para fechar modal
function closeModal(event) {
    if (!event || event.target.classList.contains('modal-overlay') || 
        event.target.classList.contains('modal-close')) {
        const modal = document.getElementById('messageModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Fechar modal com ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal({ target: { classList: { contains: () => true } } });
    }
});
```

### Passo 4: Atualizar a Renderização das Mensagens

Modifique sua função que renderiza as mensagens para incluir o truncamento:

```javascript
function renderMessage(message, index) {
    const isTruncated = message.length > MAX_CHARS;
    const displayText = truncateText(message, MAX_CHARS);
    
    return `
        <div class="message-row">
            <div>${index + 1}.</div>
            <div>
                <span class="message-text ${isTruncated ? 'truncated' : ''}" 
                      onclick="showMessagePreview('${escapeHtml(message)}')"
                      title="${isTruncated ? 'Clique para ver a mensagem completa' : ''}">
                    ${escapeHtml(displayText)}
                </span>
            </div>
            <div class="message-action">
                <!-- Seus botões de ação aqui -->
            </div>
        </div>
    `;
}
```

---

## Para React/Vue/Angular

### React

```jsx
import React, { useState } from 'react';
import './app.css';
import './global.css';

const MAX_CHARS = 50;

function MessageRow({ message, index }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isTruncated = message.length > MAX_CHARS;
  const displayText = message.substring(0, MAX_CHARS);

  return (
    <>
      <div className="message-row">
        <div>{index + 1}.</div>
        <div>
          <span
            className={`message-text ${isTruncated ? 'truncated' : ''}`}
            onClick={() => setIsModalOpen(true)}
            title={isTruncated ? 'Clique para ver a mensagem completa' : ''}
          >
            {displayText}
          </span>
        </div>
        <div className="message-action">
          {/* Seus botões aqui */}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Message Preview</h3>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">{message}</div>
          </div>
        </div>
      )}
    </>
  );
}
```

### Vue 3

```vue
<template>
  <div class="message-row">
    <div>{{ index + 1 }}.</div>
    <div>
      <span
        :class="['message-text', { truncated: isTruncated }]"
        @click="isModalOpen = true"
        :title="isTruncated ? 'Clique para ver a mensagem completa' : ''"
      >
        {{ displayText }}
      </span>
    </div>
    <div class="message-action">
      <!-- Seus botões aqui -->
    </div>
  </div>

  <div v-if="isModalOpen" class="modal-overlay" @click="isModalOpen = false">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>Message Preview</h3>
        <button class="modal-close" @click="isModalOpen = false">&times;</button>
      </div>
      <div class="modal-body">{{ message }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  message: String,
  index: Number
});

const MAX_CHARS = 50;
const isModalOpen = ref(false);

const isTruncated = computed(() => props.message.length > MAX_CHARS);
const displayText = computed(() => props.message.substring(0, MAX_CHARS));
</script>
```

### Angular

```typescript
// message-row.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-message-row',
  templateUrl: './message-row.component.html',
  styleUrls: ['./app.css', './global.css']
})
export class MessageRowComponent {
  @Input() message: string = '';
  @Input() index: number = 0;
  
  MAX_CHARS = 50;
  isModalOpen = false;

  get isTruncated(): boolean {
    return this.message.length > this.MAX_CHARS;
  }

  get displayText(): string {
    return this.message.substring(0, this.MAX_CHARS);
  }

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }
}
```

```html
<!-- message-row.component.html -->
<div class="message-row">
  <div>{{ index + 1 }}.</div>
  <div>
    <span
      [class.message-text]="true"
      [class.truncated]="isTruncated"
      (click)="openModal()"
      [title]="isTruncated ? 'Clique para ver a mensagem completa' : ''"
    >
      {{ displayText }}
    </span>
  </div>
  <div class="message-action">
    <!-- Seus botões aqui -->
  </div>
</div>

<div *ngIf="isModalOpen" class="modal-overlay" (click)="closeModal()">
  <div class="modal-content" (click)="$event.stopPropagation()">
    <div class="modal-header">
      <h3>Message Preview</h3>
      <button class="modal-close" (click)="closeModal()">&times;</button>
    </div>
    <div class="modal-body">{{ message }}</div>
  </div>
</div>
```

---

## Checklist de Integração

- [ ] Substituir/atualizar `app.css`
- [ ] Substituir/atualizar `global.css`
- [ ] Adicionar estrutura HTML do modal
- [ ] Adicionar funções JavaScript (truncateText, showMessagePreview, closeModal)
- [ ] Atualizar renderização das mensagens para incluir truncamento
- [ ] Adicionar classe `truncated` nos textos longos
- [ ] Adicionar evento `onclick` nos textos para abrir modal
- [ ] Testar com mensagens curtas e longas
- [ ] Testar responsividade (mobile, tablet, desktop)
- [ ] Testar fechar modal (ESC, click fora, botão X)

---

## Troubleshooting

### Modal não abre
- Verifique se o ID `messageModal` está correto
- Verifique se a função `showMessagePreview` está definida
- Verifique o console do navegador para erros

### Texto não trunca
- Verifique se a classe `message-text` está aplicada
- Verifique se o CSS foi carregado corretamente
- Verifique se `MAX_CHARS` está definido

### Layout ainda quebra
- Verifique se `table-layout: fixed` está em `.messages-grid`
- Verifique se as larguras das colunas estão definidas
- Limpe o cache do navegador (Ctrl+F5)

### Modal não fecha com ESC
- Verifique se o event listener foi adicionado
- Verifique se não há conflitos com outros listeners

---

## Customizações Comuns

### Alterar limite de caracteres
```javascript
const MAX_CHARS = 100; // Era 50
```

### Alterar largura do modal
```css
.modal-content {
  max-width: 800px; /* Era 600px */
}
```

### Alterar animação do modal
```css
@keyframes slideIn {
  from {
    transform: scale(0.8); /* Efeito de zoom */
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
```

### Adicionar botão de copiar no modal
```html
<div class="modal-header">
  <h3>Message Preview</h3>
  <div>
    <button onclick="copyToClipboard()">📋 Copy</button>
    <button class="modal-close" onclick="closeModal()">&times;</button>
  </div>
</div>
```

```javascript
function copyToClipboard() {
  const text = document.getElementById('modalBody').textContent;
  navigator.clipboard.writeText(text);
  alert('Copiado!');
}
```

---

## Suporte

Precisa de ajuda? Verifique:
1. Console do navegador (F12) para erros
2. Se os arquivos CSS estão sendo carregados
3. Se as funções JavaScript estão definidas
4. Se os IDs e classes estão corretos

Boa integração! 🚀
