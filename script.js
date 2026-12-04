if (window.rutaFutbolLoaded) {
    document.querySelectorAll('#catalogo').forEach((section, index) => {
        if (index > 0) section.remove();
    });
} else {
window.rutaFutbolLoaded = true;
document.querySelectorAll('#catalogo').forEach((section, index) => {
    if (index > 0) section.remove();
});

const navigationTargets = ['#inicio', '#historia', '#galeria', '#mundiales', '#juego'];
document.querySelectorAll('.main-nav a').forEach((link, index) => {
    link.href = navigationTargets[index];
});
const contentSections = document.querySelectorAll('main > .page-section');
['historia', 'galeria', 'mundiales', 'juego'].forEach((sectionId, index) => {
    if (contentSections[index]) contentSections[index].id = sectionId;
});

const STORAGE_KEY = 'rutaFutbolTeams';
const DEFAULT_TEAMS = [
    { id: 1, name: 'Brasil', league: 'Mundial', titles: 5 },
    { id: 2, name: 'Real Madrid', league: 'LaLiga', titles: 36 },
    { id: 3, name: 'FC Barcelona', league: 'LaLiga', titles: 28 }
];
const GALLERY_IMAGES = [
    'img/estadio-futbol-noche_23-2151976040.avif',
    'img/pexels-photo-274506.avif',
    'img/images.jpg',
    'img/images (1).jpg',
    'img/images (2).jpg',
    'img/images (3).jpg',
    'img/images (4).jpg',
    'img/images (6).jpg',
    'img/71h5ymaD3jL._AC_UF894,1000_QL80_.jpg',
    'img/images (5).jpg'
];

document.querySelectorAll('.gallery img').forEach((image, index) => {
    image.src = GALLERY_IMAGES[index];
});

const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
    });
}

let teams = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_TEAMS;
let editingId = null;
const form = document.querySelector('#team-form');
const tableBody = document.querySelector('#team-table-body');
const formTitle = document.querySelector('#form-title');
const submitButton = document.querySelector('#submit-button');
const cancelButton = document.querySelector('#cancel-button');

function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[character]));
}

function renderTeams() {
    tableBody.innerHTML = teams.map((team) => `<tr><td>${escapeHtml(team.name)}</td><td><span class="type-pill">${escapeHtml(team.league)}</span></td><td>${team.titles}</td><td><button class="table-action" data-action="edit" data-id="${team.id}">Editar</button><button class="table-action delete" data-action="delete" data-id="${team.id}">Eliminar</button></td></tr>`).join('');
}

function resetForm() {
    form.reset();
    editingId = null;
    formTitle.textContent = 'Anadir equipo';
    submitButton.textContent = 'Guardar equipo';
    cancelButton.classList.add('hidden');
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = new FormData(form);
    const team = { name: data.get('name').trim(), league: data.get('league'), titles: Number(data.get('titles')) };
    teams = editingId ? teams.map((item) => item.id === editingId ? { ...item, ...team } : item) : [...teams, { id: Date.now(), ...team }];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
    renderTeams();
    resetForm();
});

tableBody.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === 'edit') {
        const team = teams.find((item) => item.id === id);
        editingId = id;
        document.querySelector('#team-name').value = team.name;
        document.querySelector('#team-league').value = team.league;
        document.querySelector('#team-titles').value = team.titles;
        formTitle.textContent = 'Editar equipo';
        submitButton.textContent = 'Actualizar equipo';
        cancelButton.classList.remove('hidden');
    }
    if (button.dataset.action === 'delete' && window.confirm('Quieres eliminar este equipo?')) {
        teams = teams.filter((item) => item.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
        renderTeams();
    }
});

cancelButton.addEventListener('click', resetForm);
renderTeams();
}
