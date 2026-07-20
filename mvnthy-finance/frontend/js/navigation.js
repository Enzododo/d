function navigateToAuth(authPage) {
    document.getElementById('page-landing').classList.remove('active');
    document.getElementById('page-login').classList.remove('active');
    document.getElementById('page-register').classList.remove('active');
    document.getElementById(`page-${authPage}`).classList.add('active');
}

function backToLanding() {
    document.getElementById('page-login').classList.remove('active');
    document.getElementById('page-register').classList.remove('active');
    document.getElementById('page-landing').classList.add('active');
}

function switchPage(pageName) {
    document.querySelectorAll('#app-content .page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.sidebar-menu li').forEach(m => m.classList.remove('active'));
    document.getElementById(`page-${pageName}`).classList.add('active');
    document.getElementById(`menu-${pageName}`).classList.add('active');
}

function startGuestMode() {
    isGuestMode = true;
    userBadge.innerText = "Guest Mode";
    userBadge.style.backgroundColor = "#ff980033";
    userBadge.style.color = "#ff9800";
    enterApp();
}

function enterApp() {
    document.getElementById('page-landing').classList.remove('active');
    document.getElementById('app-sidebar').classList.remove('hidden');
    document.getElementById('app-content').classList.remove('full-width');
    switchPage('dashboard');
    renderData();
}

function logout() {
    document.getElementById('app-sidebar').classList.add('hidden');
    document.getElementById('app-content').classList.add('full-width');
    document.getElementById('page-landing').classList.add('active');
}
