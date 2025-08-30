let currentUser  = null;
let userMemorial = null;

// Carregar dados do usuário e memorial
function loadDashboard() {
    currentUser  = JSON.parse(localStorage.getItem('currentUser '));
    if (!currentUser ) {
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('userName').textContent = currentUser .name;

    // Carregar memorial do usuário
    const memorials = JSON.parse(localStorage.getItem('memorials'));
    userMemorial = memorials.find(memorial => memorial.userId === currentUser .id);

    if (userMemorial) {
        showExistingMemorial();
    } else {
        showEmptyState();
    }
}

function showEmptyState() {
    document.getElementById('memorialStatus').classList.remove('hidden');
    document.getElementById('createForm').classList.add('hidden');
    document.getElementById('existingMemorial').classList.add('hidden');
}

function showCreateForm() {
    document.getElementById('memorialStatus').classList.add('hidden');
    document.getElementById('createForm').classList.remove('hidden');
    document.getElementById('existingMemorial').classList.add('hidden');
}

function hideCreateForm() {
    if (userMemorial) {
        showExistingMemorial();
    } else {
        showEmptyState();
    }
}

function showExistingMemorial() {
    document.getElementById('memorialStatus').classList.add('hidden');
    document.getElementById('createForm').classList.add('hidden');
    document.getElementById('existingMemorial').classList.remove('hidden');

    document.getElementById('memorialTitle').textContent = userMemorial.name;
    
    const statusText = userMemorial.approved ? 
        '✅ Aprovado - Seu memorial está público' : 
        '⏳ Aguardando aprovação';
    
    document.getElementById('memorialStatusText').textContent = statusText;
    
    let dates = '';
    if (userMemorial.birthDate) {
        dates += `Nascimento: ${formatDate(userMemorial.birthDate)}\n`;
    }
    dates += `Falecimento: ${formatDate(userMemorial.deathDate)}`;
    
    document.getElementById('memorialDates').textContent = dates;
    document.getElementById('memorialBiography').textContent = userMemorial.biography;
    
    if (userMemorial.mainPhoto) {
        document.getElementById('memorialImage').src = userMemorial.mainPhoto;
    }
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('pt-BR');
}

function createMemorial() {
    const name = document.getElementById('memorialName').value.trim();
    const birthDate = document.getElementById('birthDate').value;
    const deathDate = document.getElementById('deathDate').value;
    const burialPlace = document.getElementById('burialPlace').value.trim();
    const biography = document.getElementById('biography').value.trim();
    const mainPhotoFile = document.getElementById('mainPhoto').files[0];

    if (!name || !deathDate || !biography) {
        alert('Por favor, preencha os campos obrigatórios: Nome, Data de Falecimento e Biografia.');
        return;
    }

    let mainPhotoUrl = '';
    if (mainPhotoFile) {
        // Simular upload - em produção seria enviado para servidor
        mainPhotoUrl = URL.createObjectURL(mainPhotoFile);
    }

    const memorials = JSON.parse(localStorage.getItem('memorials'));
    const newMemorial = {
        id: Date.now().toString(),
        userId: currentUser .id,
        userName: currentUser .name,
        name,
        birthDate,
        deathDate,
        burialPlace,
        biography,
        mainPhoto: mainPhotoUrl,
        approved: false,
        createdAt: new Date().toISOString(),
        photos: [],
        videos: []
    };

    memorials.push(newMemorial);
    localStorage.setItem('memorials', JSON.stringify(memorials));
    
    userMemorial = newMemorial;
    showExistingMemorial();
    
    alert('Memorial criado com sucesso! Aguarde a aprovação da nossa equipe.');
}

function editMemorial() {
    // Implementar edição do memorial
    alert('Funcionalidade de edição em desenvolvimento');
}

// Carregar dashboard quando a página abrir
loadDashboard();
