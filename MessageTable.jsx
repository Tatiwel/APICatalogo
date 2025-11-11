import React, { useState } from 'react';
import './app.css';
import './global.css';

const MAX_CHARS = 50;

const MessageTable = () => {
  const [messages, setMessages] = useState([
    "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "b",
    "c"
  ]);
  const [inputValue, setInputValue] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Função para truncar texto
  const truncateText = (text, maxLength) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength);
    }
    return text;
  };

  // Função para criar nova mensagem
  const createMessage = () => {
    if (inputValue.trim()) {
      setMessages([inputValue.trim(), ...messages]);
      setInputValue('');
    }
  };

  // Função para editar mensagem
  const editMessage = (index) => {
    const newMessage = prompt('Edit message:', messages[index]);
    if (newMessage !== null && newMessage.trim() !== '') {
      const updatedMessages = [...messages];
      updatedMessages[index] = newMessage.trim();
      setMessages(updatedMessages);
    }
  };

  // Função para deletar mensagem
  const deleteMessage = (index) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      const updatedMessages = messages.filter((_, i) => i !== index);
      setMessages(updatedMessages);
    }
  };

  // Função para abrir modal
  const openModal = (message) => {
    setModalMessage(message);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Função para fechar modal
  const closeModal = () => {
    setIsModalOpen(false);
    setModalMessage('');
    document.body.style.overflow = 'auto';
  };

  // Handler para tecla Enter
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      createMessage();
    }
  };

  // Handler para tecla ESC
  React.useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);

  return (
    <div className="app-container">
      <h1>Type Something:</h1>
      
      <input
        type="text"
        className="input-field"
        placeholder="Type here."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
      />
      <button className="btn-submit" onClick={createMessage}>
        Create a Message
      </button>
      
      <div style={{ marginTop: '2rem' }}>
        <h2 style={{ textAlign: 'left', marginBottom: '1rem' }}>Last Messages:</h2>
        
        {messages.length === 0 ? (
          <div className="no_messages_yet">No messages yet</div>
        ) : (
          <div className="messages-grid">
            <div className="messages-header">
              <div>Index</div>
              <div>Message</div>
              <div>Action</div>
            </div>
            
            {messages.map((message, index) => {
              const isTruncated = message.length > MAX_CHARS;
              const displayText = truncateText(message, MAX_CHARS);
              
              return (
                <div key={index} className="message-row">
                  <div>{index + 1}.</div>
                  <div>
                    <span
                      className={`message-text ${isTruncated ? 'truncated' : ''}`}
                      onClick={() => openModal(message)}
                      title={isTruncated ? 'Clique para ver a mensagem completa' : ''}
                    >
                      {displayText}
                    </span>
                  </div>
                  <div className="message-action">
                    <button
                      className="btn-edit"
                      onClick={() => editMessage(index)}
                      title="Edit"
                    >
                      <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => deleteMessage(index)}
                      title="Delete"
                    >
                      <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de Preview */}
      {isModalOpen && (
        <div
          className="modal-overlay"
          onClick={(e) => {
            if (e.target.classList.contains('modal-overlay')) {
              closeModal();
            }
          }}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Message Preview</h3>
              <button className="modal-close" onClick={closeModal}>
                &times;
              </button>
            </div>
            <div className="modal-body">{modalMessage}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageTable;
