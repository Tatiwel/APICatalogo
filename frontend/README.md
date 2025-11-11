# Sistema de Mensagens - Frontend

## 📋 Descrição

Sistema de mensagens responsivo com funcionalidade de truncamento de texto e preview em modal.

## ✨ Funcionalidades Implementadas

### 1. **Truncamento de Texto Responsivo**
- Mensagens longas são automaticamente truncadas após 50 caracteres
- Exibição de "..." no final para indicar que há mais conteúdo
- Limite ajustável através da constante `MAX_CHARS` no arquivo `app.js`

### 2. **Modal de Preview**
- Ao clicar em uma mensagem truncada, abre um modal com o conteúdo completo
- Modal responsivo e centralizado
- Pode ser fechado clicando:
  - No botão "×" (fechar)
  - Fora do modal (overlay)
  - Pressionando a tecla ESC

### 3. **Layout Responsivo**
- Adaptação automática para diferentes tamanhos de tela
- Breakpoints em 768px e 480px
- Ajuste de largura máxima do texto conforme o dispositivo

### 4. **Funcionalidades Adicionais**
- Adicionar novas mensagens
- Editar mensagens existentes
- Excluir mensagens
- Timestamp automático
- Mensagens de exemplo pré-carregadas

## 🚀 Como Usar

### Abrir o Sistema

1. **Opção 1: Abrir diretamente no navegador**
   ```bash
   # No diretório /vercel/sandbox/frontend
   # Abra o arquivo index.html no seu navegador
   ```

2. **Opção 2: Usar um servidor local**
   ```bash
   # Com Python 3
   cd /vercel/sandbox/frontend
   python3 -m http.server 8000
   # Acesse: http://localhost:8000
   ```

   ```bash
   # Com Node.js (npx)
   cd /vercel/sandbox/frontend
   npx http-server -p 8000
   # Acesse: http://localhost:8000
   ```

### Interagir com o Sistema

1. **Adicionar Mensagem**: Digite no campo de texto e clique em "Enviar Mensagem" ou pressione Enter
2. **Ver Mensagem Completa**: Clique no texto truncado (com "...")
3. **Editar Mensagem**: Clique no ícone de lápis
4. **Excluir Mensagem**: Clique no ícone de lixeira

## 📁 Estrutura de Arquivos

```
frontend/
├── index.html          # Estrutura HTML principal
├── app.js             # Lógica JavaScript
├── README.md          # Esta documentação
└── styles/
    ├── global.css     # Estilos globais
    └── app.css        # Estilos específicos do sistema de mensagens
```

## 🎨 Customização

### Alterar o Limite de Caracteres

No arquivo `app.js`, modifique a constante:
```javascript
const MAX_CHARS = 50; // Altere para o valor desejado
```

### Alterar Cores do Modal

No arquivo `app.css`, seção `.modal-content`:
```css
.modal-content {
  background-color: #fff; /* Cor de fundo */
  /* ... */
}
```

### Ajustar Largura Máxima do Texto

No arquivo `app.css`, seção `.message-text`:
```css
.message-text {
  max-width: 300px; /* Ajuste conforme necessário */
  /* ... */
}
```

## 📱 Responsividade

O sistema se adapta automaticamente para:

- **Desktop** (> 768px): Largura máxima de 300px para mensagens
- **Tablet** (≤ 768px): Largura máxima de 150px para mensagens
- **Mobile** (≤ 480px): Largura máxima de 100px para mensagens

## 🔧 Tecnologias Utilizadas

- HTML5
- CSS3 (com Flexbox e animações)
- JavaScript Vanilla (ES6+)
- SVG para ícones

## ⚡ Performance

- Sem dependências externas
- Carregamento rápido
- Animações suaves com CSS
- Código otimizado e limpo

## 🐛 Solução de Problemas

### O modal não abre
- Verifique se o JavaScript está carregado corretamente
- Abra o console do navegador (F12) para ver erros

### Layout quebrado
- Certifique-se de que os arquivos CSS estão no caminho correto
- Verifique se não há conflitos com outros estilos

### Mensagens não aparecem
- Verifique se o arquivo `app.js` está carregado
- Abra o console do navegador para verificar erros JavaScript

## 📝 Notas

- O sistema usa armazenamento em memória (as mensagens são perdidas ao recarregar a página)
- Para persistência, integre com a API backend (APICatalogo)
- As mensagens de exemplo são carregadas automaticamente ao iniciar
