// Inicializar dados de exemplo se não existirem
function initializeData() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    if (!localStorage.getItem('memorials')) {
        localStorage.setItem('memorials', JSON.stringify([]));
    }
    
    // Adicionar usuário admin padrão (senha: admin123)
    const users = JSON.parse(localStorage.getItem('users'));
    const adminExists = users.find(user => user.email === 'admin@memorial.com');
    if (!adminExists) {
        users.push({
            id: 'admin',
            name: 'Administrador',
            email: 'admin@memorial.com',
            password: 'admin123',
            isAdmin: true,
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Trocar entre formulários
function showSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

// Cadastrar usuário
function signup() {
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();

    if (!name || !email || !password) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users'));
    const userExists = users.find(user => user.email === email);
    
    if (userExists) {
        alert('Este email já está cadastrado.');
        return;
    }

    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password, // Em produção, usar bcrypt para hash
        isAdmin: false,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Conta criada com sucesso! Agora você pode fazer login.');
    showLogin();
}

// Login de usuário
function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
    } else {
        alert('Email ou senha incorretos.');
    }
}

// Login administrativo
function adminLogin() {
    const password = document.getElementById('adminPassword').value.trim();
    
    const users = JSON.parse(localStorage.getItem('users'));
    const admin = users.find(user => user.email === 'admin@memorial.com' && user.password === password);
    
    if (admin) {
        localStorage.setItem('currentUser', JSON.stringify(admin));
        window.location.href = 'admin.html';
    } else {
        alert('Senha administrativa incorreta.');
    }
}

// Verificar se usuário está logado
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'login.html';
    }
    return currentUser;
}

// Fazer logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Inicializar dados quando a página carregar
initializeData();
