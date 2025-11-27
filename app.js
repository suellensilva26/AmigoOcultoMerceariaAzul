// Estado da aplicação
let currentDraw = {
    id: null,
    eventName: '',
    eventDate: '',
    minValue: null,
    maxValue: null,
    description: '',
    participants: [],
    results: {},
    wishlists: {},
    participantTokens: {}
};

// Navegação entre páginas
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

function showEntryPage() {
    showPage('page-entry');
    // Limpar estado ao voltar ao início
    currentDraw = {
        id: null,
        eventName: '',
        eventDate: '',
        minValue: null,
        maxValue: null,
        description: '',
        participants: [],
        results: {},
        wishlists: {},
        participantTokens: {}
    };
    saveDrawToStorage();
}

function showCreateForm() {
    showPage('page-create');
    // Limpar formulário
    document.getElementById('form-create').reset();
}

function goBackToCreate() {
    showPage('page-create');
}

// Formulário de Criação
function handleCreateForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    currentDraw.eventName = formData.get('eventName');
    currentDraw.eventDate = formData.get('eventDate');
    currentDraw.minValue = formData.get('minValue') ? parseFloat(formData.get('minValue')) : null;
    currentDraw.maxValue = formData.get('maxValue') ? parseFloat(formData.get('maxValue')) : null;
    currentDraw.description = formData.get('eventDescription') || '';
    
    // Gerar ID único para o sorteio
    currentDraw.id = generateUUID();
    
    showPage('page-participants');
    updateParticipantsDisplay();
}

// Gerenciamento de Participantes
function addParticipant() {
    const input = document.getElementById('participant-name');
    const name = input.value.trim();
    
    if (!name) {
        showError('participants-error', 'Por favor, digite um nome válido.');
        return;
    }
    
    // Verificar duplicação (case-insensitive)
    const nameLower = name.toLowerCase();
    const isDuplicate = currentDraw.participants.some(p => p.toLowerCase() === nameLower);
    
    if (isDuplicate) {
        showError('participants-error', 'Este nome já foi adicionado. Por favor, use um nome diferente.');
        return;
    }
    
    currentDraw.participants.push(name);
    input.value = '';
    updateParticipantsDisplay();
    saveDrawToStorage();
    hideError('participants-error');
}

function removeParticipant(index) {
    currentDraw.participants.splice(index, 1);
    updateParticipantsDisplay();
    saveDrawToStorage();
}

function handleParticipantKeyPress(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        addParticipant();
    }
}

function updateParticipantsDisplay() {
    const list = document.getElementById('participants-list');
    const counter = document.getElementById('participants-count');
    const btnReview = document.getElementById('btn-review');
    
    counter.textContent = currentDraw.participants.length;
    
    // Limpar lista
    list.innerHTML = '';
    
    // Adicionar participantes
    currentDraw.participants.forEach((name, index) => {
        const item = document.createElement('div');
        item.className = 'participant-item';
        item.innerHTML = `
            <span class="participant-name">${escapeHtml(name)}</span>
            <button type="button" class="btn-remove" onclick="removeParticipant(${index})">
                ✕ Remover
            </button>
        `;
        list.appendChild(item);
    });
    
    // Validar mínimo de participantes
    const isValid = currentDraw.participants.length >= 3;
    btnReview.disabled = !isValid;
    
    if (currentDraw.participants.length > 0 && currentDraw.participants.length < 3) {
        showError('participants-error', 'É necessário adicionar pelo menos 3 participantes para realizar o sorteio.');
    } else {
        hideError('participants-error');
    }
}

// Página de Revisão
function showReviewPage() {
    if (currentDraw.participants.length < 3) {
        showError('participants-error', 'É necessário adicionar pelo menos 3 participantes para realizar o sorteio.');
        return;
    }
    
    // Preencher dados de revisão
    document.getElementById('review-event-name').textContent = currentDraw.eventName;
    document.getElementById('review-event-date').textContent = formatDate(currentDraw.eventDate);
    
    // Valores
    if (currentDraw.minValue !== null || currentDraw.maxValue !== null) {
        const min = currentDraw.minValue !== null ? `R$ ${currentDraw.minValue.toFixed(2)}` : 'Sem mínimo';
        const max = currentDraw.maxValue !== null ? `R$ ${currentDraw.maxValue.toFixed(2)}` : 'Sem máximo';
        document.getElementById('review-value-range').textContent = `${min} - ${max}`;
        document.getElementById('review-values').style.display = 'block';
    } else {
        document.getElementById('review-values').style.display = 'none';
    }
    
    // Descrição
    if (currentDraw.description) {
        document.getElementById('review-event-description').textContent = currentDraw.description;
        document.getElementById('review-description').style.display = 'block';
    } else {
        document.getElementById('review-description').style.display = 'none';
    }
    
    // Participantes
    document.getElementById('review-participants-count').textContent = currentDraw.participants.length;
    const participantsList = document.getElementById('review-participants-list');
    participantsList.innerHTML = '';
    currentDraw.participants.forEach(name => {
        const li = document.createElement('li');
        li.textContent = name;
        participantsList.appendChild(li);
    });
    
    showPage('page-review');
}

function goBackToParticipants() {
    showPage('page-participants');
}

// Algoritmo de Sorteio Seguro (Fisher-Yates com validação)
function performDraw() {
    const participants = [...currentDraw.participants];
    
    if (participants.length < 3) {
        alert('Erro: É necessário pelo menos 3 participantes para realizar o sorteio.');
        return;
    }
    
    // Mostrar loading
    const loadingDiv = document.getElementById('result-loading');
    if (loadingDiv) {
        loadingDiv.style.display = 'block';
    }
    
    // Executar sorteio em pequeno delay para mostrar loading
    setTimeout(() => {
        const result = safeDraw(participants);
        
        if (!result) {
            alert('Erro: Não foi possível realizar o sorteio. Por favor, tente novamente.');
            showPage('page-review');
            return;
        }
        
        // Salvar resultados
        currentDraw.results = result;
        
        // Gerar tokens únicos para cada participante
        currentDraw.participantTokens = {};
        participants.forEach(participant => {
            currentDraw.participantTokens[participant] = generateUUID();
        });
        
        saveDrawToStorage();
        
        // Mostrar página de links de compartilhamento
        showShareLinksPage();
    }, 500);
}

function safeDraw(participants) {
    const maxAttempts = 100;
    let attempts = 0;
    
    while (attempts < maxAttempts) {
        attempts++;
        
        // Criar cópia do array
        const shuffled = [...participants];
        
        // Fisher-Yates Shuffle
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        
        // Validação rigorosa: verificar se nenhuma pessoa se sorteou
        let isValid = true;
        for (let i = 0; i < participants.length; i++) {
            if (participants[i] === shuffled[i]) {
                isValid = false;
                break;
            }
        }
        
        if (isValid) {
            // Criar objeto de resultados
            const result = {};
            participants.forEach((participant, index) => {
                result[participant] = shuffled[index];
            });
            
            console.log(`Sorteio realizado com sucesso após ${attempts} tentativa(s)`);
            return result;
        } else {
            console.log(`Tentativa ${attempts} falhou: pessoa sorteou a si mesma`);
        }
    }
    
    console.error(`Erro: Não foi possível gerar sorteio válido após ${maxAttempts} tentativas`);
    return null;
}

// Página de Links de Compartilhamento
function showShareLinksPage() {
    const linksList = document.getElementById('share-links-list');
    linksList.innerHTML = '';
    
    const baseUrl = window.location.origin + window.location.pathname;
    
    Object.keys(currentDraw.results).forEach(participant => {
        const token = currentDraw.participantTokens[participant];
        const link = `${baseUrl}?draw=${currentDraw.id}&token=${token}`;
        
        const linkItem = document.createElement('div');
        linkItem.className = 'share-link-item';
        linkItem.style.cssText = 'padding: 15px; margin-bottom: 15px; background-color: var(--cinza-claro); border-radius: 6px; border: 1px solid #ddd;';
        linkItem.innerHTML = `
            <div style="margin-bottom: 10px;">
                <strong style="color: var(--azul-marinho);">${escapeHtml(participant)}</strong>
            </div>
            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
                <input type="text" value="${link}" readonly 
                    style="flex: 1; min-width: 200px; padding: 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px;"
                    id="link-${token}"
                    onclick="this.select()"
                >
                <button class="btn btn-primary" onclick="copyLink('${token}')" style="padding: 8px 16px; font-size: 14px;">
                    📋 Copiar
                </button>
                <button class="btn btn-secondary" onclick="shareLinkWhatsApp('${participant}', '${link}')" style="padding: 8px 16px; font-size: 14px;">
                    💬 WhatsApp
                </button>
            </div>
        `;
        linksList.appendChild(linkItem);
    });
    
    showPage('page-share-links');
}

function copyLink(token) {
    const input = document.getElementById(`link-${token}`);
    input.select();
    document.execCommand('copy');
    showTemporaryMessage('Link copiado!');
}

function shareLinkWhatsApp(participant, link) {
    const safeParticipant = participant.replace(/'/g, "\\'");
    const message = encodeURIComponent(
        `🎁 Amigo Oculto - ${currentDraw.eventName}\n\n` +
        `Olá ${participant}!\n\n` +
        `Clique no link abaixo para ver seu resultado do sorteio:\n${link}\n\n` +
        `Boa sorte! 🎉`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
}

function copyAllLinks() {
    const baseUrl = window.location.origin + window.location.pathname;
    let allLinks = '🔗 LINKS DO AMIGO OCULTO\n\n';
    allLinks += `Evento: ${currentDraw.eventName}\n\n`;
    
    Object.keys(currentDraw.results).forEach(participant => {
        const token = currentDraw.participantTokens[participant];
        const link = `${baseUrl}?draw=${currentDraw.id}&token=${token}`;
        allLinks += `${participant}:\n${link}\n\n`;
    });
    
    navigator.clipboard.writeText(allLinks).then(() => {
        showTemporaryMessage('Todos os links foram copiados!');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = allLinks;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showTemporaryMessage('Todos os links foram copiados!');
    });
}

function displayResult(participantName, drawnName) {
    // Esconder loading
    const loadingDiv = document.getElementById('result-loading');
    if (loadingDiv) {
        loadingDiv.style.display = 'none';
    }
    
    const resultContent = document.getElementById('result-content');
    if (resultContent) {
        resultContent.style.display = 'block';
    }
    
    document.getElementById('result-name').textContent = drawnName;
    document.getElementById('result-event-name').textContent = currentDraw.eventName;
    
    // Salvar nome sorteado para compartilhamento
    currentDraw.currentDrawnName = drawnName;
    currentWishlistParticipant = participantName;
    
    // Inicializar wishlist se não existir
    if (!currentDraw.wishlists[participantName]) {
        currentDraw.wishlists[participantName] = [];
    }
    
    saveDrawToStorage();
}

// Compartilhamento
function copyResult() {
    const name = currentDraw.currentDrawnName || document.getElementById('result-name').textContent;
    const text = `Você tirou: ${name}`;
    
    navigator.clipboard.writeText(text).then(() => {
        showTemporaryMessage('Resultado copiado para a área de transferência!');
    }).catch(() => {
        // Fallback para navegadores antigos
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showTemporaryMessage('Resultado copiado para a área de transferência!');
    });
}

function shareWhatsApp() {
    const name = currentDraw.currentDrawnName || document.getElementById('result-name').textContent;
    const eventName = currentDraw.eventName;
    const message = encodeURIComponent(
        `🎁 Amigo Oculto - ${eventName}\n\n` +
        `Você tirou: ${name}\n\n` +
        `Boa sorte com o presente! 🎉`
    );
    const url = `https://wa.me/?text=${message}`;
    window.open(url, '_blank');
}

// Wishlist
let currentWishlistParticipant = null;

function viewWishlist() {
    if (!currentWishlistParticipant) {
        // Se não houver participante definido, usar o primeiro disponível
        currentWishlistParticipant = Object.keys(currentDraw.results)[0];
    }
    
    // Inicializar wishlist se não existir
    if (!currentDraw.wishlists[currentWishlistParticipant]) {
        currentDraw.wishlists[currentWishlistParticipant] = [];
    }
    
    document.getElementById('wishlist-subtitle').textContent = 
        `Minha lista de desejos`;
    
    updateWishlistDisplay();
    showPage('page-wishlist');
}

function addWishlistItem() {
    const input = document.getElementById('wishlist-item');
    const item = input.value.trim();
    
    if (!item) {
        return;
    }
    
    if (!currentDraw.wishlists[currentWishlistParticipant]) {
        currentDraw.wishlists[currentWishlistParticipant] = [];
    }
    
    currentDraw.wishlists[currentWishlistParticipant].push(item);
    input.value = '';
    updateWishlistDisplay();
    saveDrawToStorage();
}

function removeWishlistItem(index) {
    currentDraw.wishlists[currentWishlistParticipant].splice(index, 1);
    updateWishlistDisplay();
    saveDrawToStorage();
}

function handleWishlistKeyPress(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        addWishlistItem();
    }
}

function updateWishlistDisplay() {
    const list = document.getElementById('wishlist-items');
    list.innerHTML = '';
    
    const items = currentDraw.wishlists[currentWishlistParticipant] || [];
    
    if (items.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--cinza-chumbo); padding: 20px;">Nenhum item adicionado ainda.</p>';
        return;
    }
    
    items.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'wishlist-item';
        itemDiv.innerHTML = `
            <span class="wishlist-item-text">${escapeHtml(item)}</span>
            <button type="button" class="btn-remove" onclick="removeWishlistItem(${index})">
                ✕ Remover
            </button>
        `;
        list.appendChild(itemDiv);
    });
}

function shareWishlistLink() {
    // Gerar link único para wishlist usando o token do participante
    const drawId = currentDraw.id;
    const token = currentDraw.participantTokens[currentWishlistParticipant];
    const url = `${window.location.origin}${window.location.pathname}?draw=${drawId}&token=${token}`;
    
    navigator.clipboard.writeText(url).then(() => {
        showTemporaryMessage('Link copiado para a área de transferência!');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = url;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showTemporaryMessage('Link copiado para a área de transferência!');
    });
}

function goBackToResults() {
    showPage('page-results');
}

function goToHome() {
    showEntryPage();
}

// Utilitários
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

function showTemporaryMessage(message) {
    // Criar elemento de mensagem temporária
    const msgDiv = document.createElement('div');
    msgDiv.className = 'success-message';
    msgDiv.textContent = message;
    msgDiv.style.position = 'fixed';
    msgDiv.style.top = '80px';
    msgDiv.style.left = '50%';
    msgDiv.style.transform = 'translateX(-50%)';
    msgDiv.style.zIndex = '1000';
    msgDiv.style.maxWidth = '90%';
    msgDiv.style.width = '400px';
    
    document.body.appendChild(msgDiv);
    
    setTimeout(() => {
        msgDiv.style.opacity = '0';
        msgDiv.style.transition = 'opacity 0.3s';
        setTimeout(() => {
            document.body.removeChild(msgDiv);
        }, 300);
    }, 3000);
}

// LocalStorage
function saveDrawToStorage() {
    try {
        if (currentDraw.id) {
            const draws = getDrawsFromStorage();
            draws[currentDraw.id] = currentDraw;
            localStorage.setItem('amigoOcultoDraws', JSON.stringify(draws));
        }
    } catch (error) {
        console.error('Erro ao salvar no localStorage:', error);
    }
}

function getDrawsFromStorage() {
    try {
        const stored = localStorage.getItem('amigoOcultoDraws');
        return stored ? JSON.parse(stored) : {};
    } catch (error) {
        console.error('Erro ao ler do localStorage:', error);
        return {};
    }
}

function loadDrawFromStorage(drawId) {
    try {
        const draws = getDrawsFromStorage();
        if (draws[drawId]) {
            currentDraw = draws[drawId];
            return true;
        }
    } catch (error) {
        console.error('Erro ao carregar do localStorage:', error);
    }
    return false;
}

// Função para encontrar participante por token
function findParticipantByToken(token) {
    if (!currentDraw.participantTokens) {
        return null;
    }
    for (const [participant, participantToken] of Object.entries(currentDraw.participantTokens)) {
        if (participantToken === token) {
            return participant;
        }
    }
    return null;
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Verificar se há parâmetros na URL para carregar sorteio específico
    const urlParams = new URLSearchParams(window.location.search);
    const drawId = urlParams.get('draw');
    const token = urlParams.get('token');
    
    if (drawId && loadDrawFromStorage(drawId)) {
        if (token) {
            const participant = findParticipantByToken(token);
            
            if (participant && currentDraw.results[participant]) {
                // Mostrar resultado para participante específico
                const drawnName = currentDraw.results[participant];
                displayResult(participant, drawnName);
                showPage('page-results');
            } else {
                // Token inválido
                alert('Link inválido ou expirado. Por favor, solicite um novo link.');
                showPage('page-entry');
            }
        } else {
            // Sem token - mostrar página inicial ou página de links se já foi sorteado
            if (currentDraw.results && Object.keys(currentDraw.results).length > 0) {
                // Sorteio já foi realizado - mostrar página de links
                showShareLinksPage();
            } else {
                // Sorteio ainda não foi realizado
                showPage('page-entry');
            }
        }
    } else {
        showPage('page-entry');
    }
});

