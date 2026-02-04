// App JS: navigation, charts, users, upload/save
(function(){
    // Attendre que le DOM soit complètement chargé
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
    // Fonction utilitaire pour les notifications
    function notify(message, type = 'info') {
        const n = document.createElement('div');
        n.textContent = message;
        n.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            background: ${type === 'error' ? '#e74c3c' : type === 'success' ? '#27ae60' : '#3498db'};
            color: white;
            border-radius: 5px;
            z-index: 9999;
            font-size: 14px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        `;
        document.body.appendChild(n);
        setTimeout(() => n.remove(), 3000);
    }

    // Fonction d'échappement XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    const pngData = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAADICAYAAABS39xVAAAA+klEQVR4nO3BMQEAAADCoPVPbQhfoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4NuyQAAHJUU5BAAAA';
    const jpgData = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAyADIDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWn5KjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlbaWmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/2Q==';
    const pdfData = 'data:application/pdf;base64,JVBERi0xLjAKCjEgMCBvYmogICUgZW50cnkgcG9pbnQKPDwKICAvVHlwZSAvQ2F0YWxvZwogIC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKCjIgMCBvYmoKPDwKICAvVHlwZSAvUGFnZXMKICAvTWVkaWFCb3ggWyAwIDAgMjAwIDIwMCBdCiAgL0NvdW50IDEKICAvS2lkcyBbIDMgMCBSIF0KPj4KZW5kb2JqCgozIDAgb2JqCjw8CiAgL1R5cGUgL1BhZ2UKICAvUGFyZW50IDIgMCBSCiAgL1Jlc291cmNlcyA8PAogICAgL0ZvbnQgPDwKICAgICAgL0YxIDQgMCBSCiAgICA+PgogID4+CiAgL0NvbnRlbnRzIDUgMCBSCj4+CmVuZG9iagoxIDAgb2JqCjw8CiAgL1R5cGUgL0ZvbnQKICAvU3VidHlwZSAvVHlwZTEKICAvQmFzZUZvbnQgL0hlbHZldGljYQo+PgplbmRvYmoKCjUgMCBvYmoKPDwgL0xlbmd0aCA0ICBSVTA+PgpzdHJlYW0KQlQKL0YxIDEyIFRmCjUwIDUwIFRkCihDaGFydCk+AEoKRVQKZW5kc3RyZWFtCmVuZG9iCg==';

    const defaultCharts = [
        { id: 1, name: 'Approche ILS LFPG', airport: 'LFPG', description: 'Approche ILS piste 26L', category: 'Approche', owner: 'admin', fileName: 'LFPG_ILS.png', fileType: 'image/png', fileData: pngData },
        { id: 2, name: 'SID Nord LFPG', airport: 'LFPG', description: 'Décollage direction Nord', category: 'SID', owner: 'admin', fileName: 'LFPG_SID.jpg', fileType: 'image/jpeg', fileData: jpgData },
        { id: 3, name: 'STAR ORLY', airport: 'LFPO', description: 'Arrivée standard', category: 'STAR', owner: 'admin', fileName: 'LFPO_STAR.pdf', fileType: 'application/pdf', fileData: pdfData },
        { id: 4, name: 'Ground Map LFBO', airport: 'LFBO', description: 'Plan d\'aéroport Toulouse', category: 'GND', owner: 'admin', fileName: 'LFBO_Ground.png', fileType: 'image/png', fileData: pngData },
        { id: 5, name: 'Tower Frequency LFMN', airport: 'LFMN', description: 'Fréquences et procédures Nice', category: 'TWR', owner: 'admin', fileName: 'LFMN_Tower.jpg', fileType: 'image/jpeg', fileData: jpgData },
        { id: 6, name: 'ACC France Navigation', airport: 'LFRS', description: 'Contrôle aérien France', category: 'ACC', owner: 'admin', fileName: 'ACC_France.pdf', fileType: 'application/pdf', fileData: pdfData },
        { id: 7, name: 'ILS Procedure LFLL', airport: 'LFLL', description: 'ILS approche Lyon Bron', category: 'ILS', owner: 'admin', fileName: 'LFLL_ILS.png', fileType: 'image/png', fileData: pngData },
        { id: 8, name: 'KJFK Approach Chart', airport: 'KJFK', description: 'Approche New York JFK', category: 'APP', owner: 'admin', fileName: 'KJFK_APP.jpg', fileType: 'image/jpeg', fileData: jpgData },
        { id: 9, name: 'RJTT Ground Map', airport: 'RJTT', description: 'Carte aéroport Tokyo', category: 'GND', owner: 'admin', fileName: 'RJTT_Ground.pdf', fileType: 'application/pdf', fileData: pdfData },
        { id: 10, name: 'EGLL Tower Frequencies', airport: 'EGLL', description: 'Tours Londres Heathrow', category: 'TWR', owner: 'admin', fileName: 'EGLL_Tower.png', fileType: 'image/png', fileData: pngData },
        { id: 11, name: 'EHAM ACC Routes', airport: 'EHAM', description: 'Routes de contrôle Amsterdam', category: 'ACC', owner: 'admin', fileName: 'EHAM_Routes.jpg', fileType: 'image/jpeg', fileData: jpgData }
    ];

    const majorAirports = [
        'LFPG', 'LFBO', 'LFMN', 'LFPO', 'LFKC', 'LFPN', 'LFST', 'LFBZ', 'LFLY',
        'LFQQ', 'LFLL', 'LFSN', 'LFMH', 'LFML', 'LFBD', 'LFRC', 'LFBA', 'LFBK',
        'EHAM', 'EGLL', 'EDDF', 'LIRF', 'LEMD', 'EBRU', 'LFRS', 'LTAC', 'UUWW',
        'EDDM', 'LEBL', 'LICC', 'LPPT', 'EKCH', 'ESGG', 'RJTT', 'KJFK', 'KSFO',
        'KATL', 'CYVR', 'ZSSS', 'RPLL', 'VHHH', 'KSEA', 'KLAX', 'KDFW', 'KORD',
        'LFEV', 'LFBF', 'LFMT', 'LFXS', 'LFBJ', 'LFQB', 'LFRB', 'LFRN',
        'LFSB', 'LFSQ', 'LFXL', 'LFXU', 'LFXC', 'LFXP', 'LFXB', 'LFXE', 'LFXA',
        'LFXM', 'LFXG', 'LFXX', 'LFPK', 'LFPT'
    ];

    let charts = JSON.parse(localStorage.getItem('charts')) || defaultCharts;
    let users = JSON.parse(localStorage.getItem('users')) || {};
    let currentUser = localStorage.getItem('currentUser') || null;

    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.querySelector('.close-btn');

    // Navigation
    function setupNavigation() {
        document.querySelectorAll('.nav-btn[data-page]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.target.dataset.page;
                showPage(page);
                document.querySelectorAll('.nav-btn[data-page]').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    function showPage(pageId) {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const el = document.getElementById(pageId);
        if (el) el.classList.add('active');
        if (pageId === 'charts') renderCharts();
    }

    function saveCharts() { localStorage.setItem('charts', JSON.stringify(charts)); }

    let filteredCharts = [...charts];

    function updateAirportFilter() {
        const fromCharts = [...new Set(charts.map(c => c.airport))];
        const airports = [...new Set([...majorAirports, ...fromCharts])].sort();
        const select = document.getElementById('filterAirport');
        if (!select) return;
        const currentValue = select.value;
        const options = ['<option value="">📍 Tous les aéroports</option>'];
        airports.forEach(airport => {
            options.push(`<option value="${airport}">${airport}</option>`);
        });
        select.innerHTML = options.join('');
        select.value = currentValue;
    }

    function updateChartAirportSelect() {
        const fromCharts = [...new Set(charts.map(c => c.airport))];
        const airports = [...new Set([...majorAirports, ...fromCharts])].sort();
        const select = document.getElementById('chartAirport');
        if (!select) return;
        const currentValue = select.value;
        const options = ['<option value="">-- Sélectionnez un aéroport --</option>'];
        airports.forEach(airport => {
            options.push(`<option value="${airport}">${airport}</option>`);
        });
        select.innerHTML = options.join('');
        select.value = currentValue;
    }

    function filterCharts() {
        const airportFilter = document.getElementById('filterAirport')?.value || '';
        const categoryFilter = document.getElementById('filterCategory')?.value || '';
        
        filteredCharts = charts.filter(chart => {
            const matchAirport = !airportFilter || chart.airport === airportFilter;
            const matchCategory = !categoryFilter || chart.category === categoryFilter;
            return matchAirport && matchCategory;
        });
        
        renderCharts();
    }

    function renderCharts() {
        const list = document.getElementById('chartsList');
        const chartsToDisplay = filteredCharts.length > 0 ? filteredCharts : charts;
        
        if (chartsToDisplay.length === 0) {
            list.innerHTML = '<p style="text-align:center; color:#999; grid-column:1/-1;">Aucune carte trouvée</p>';
            return;
        }

        list.innerHTML = chartsToDisplay.map(chart => {
            const hasFile = chart.fileName ? `<div style="margin-top:8px;"><span class="small-link">Fichier: ${escapeHtml(chart.fileName)}</span></div>` : '';
            const owner = chart.owner ? `<div style="margin-top:8px; font-size:0.85em; color:#666;">Propriétaire: ${escapeHtml(chart.owner)}</div>` : '';
            return `
                <div class="chart-card" onclick="window.showChartModal && window.showChartModal(${chart.id})" style="cursor:pointer;">
                    <h3>${escapeHtml(chart.name)}</h3>
                    <p>${escapeHtml(chart.description)}</p>
                    <span class="tag">${escapeHtml(chart.airport)}</span>
                    <span class="tag">${escapeHtml(chart.category)}</span>
                    ${hasFile}
                    ${owner}
                </div>
            `;
        }).join('');
    }

    // Fonction pour télécharger un fichier
    function downloadChart(id) {
        const chart = charts.find(c => c.id === id);
        if (!chart || !chart.fileData) { notify('Aucun fichier à télécharger', 'error'); return; }
        
        try {
            const link = document.createElement('a');
            link.href = chart.fileData;
            link.download = chart.fileName || 'chart_' + id;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            notify('Téléchargement lancé', 'success');
        } catch (err) {
            notify('Erreur lors du téléchargement', 'error');
        }
    }

    window.downloadChart = downloadChart;

    // Expose a function to global for onclick handler in generated markup
    window.showChartModal = function(id) {
        const chart = charts.find(c => c.id === id);
        if (!chart) return;
        let fileHtml = '';
        let downloadBtn = '';
        if (chart.fileData) {
            const isImage = chart.fileType && chart.fileType.startsWith('image/');
            if (isImage) {
                fileHtml = `<div><img class="chart-thumb" src="${chart.fileData}" alt="${escapeHtml(chart.fileName)}"></div>`;
            }
            downloadBtn = `<button id="downloadChartBtn" style="background:#3498db; color:white; padding:10px 20px; border:none; border-radius:5px; cursor:pointer; margin-top:10px; margin-right:10px;">📥 Télécharger ${escapeHtml(chart.fileName)}</button>`;
        }
        const deleteBtn = (currentUser && chart.owner === currentUser) ? `<button id="deleteChartBtn" style="background:#e74c3c; color:white; padding:10px 20px; border:none; border-radius:5px; cursor:pointer; margin-top:10px;">🗑️ Supprimer</button>` : '';

        modalBody.innerHTML = `
            <h2>${escapeHtml(chart.name)}</h2>
            <p><strong>Aéroport:</strong> ${escapeHtml(chart.airport)}</p>
            <p><strong>Catégorie:</strong> ${escapeHtml(chart.category)}</p>
            <p><strong>Description:</strong> ${escapeHtml(chart.description)}</p>
            ${fileHtml}
            <div style="margin-top:15px;">
                ${downloadBtn}
                ${deleteBtn}
            </div>
        `;
        
        // Délégation d'événement - une seule écoute
        const downloadBtn_el = document.getElementById('downloadChartBtn');
        const deleteBtn_el = document.getElementById('deleteChartBtn');
        
        if (downloadBtn_el) {
            downloadBtn_el.onclick = () => downloadChart(id);
        }
        if (deleteBtn_el) {
            deleteBtn_el.onclick = () => deleteChart(id);
        }
        
        modal.classList.add('show');
    };

    function deleteChart(id) {
        charts = charts.filter(c => c.id !== id);
        saveCharts();
        updateAirportFilter();
        updateChartAirportSelect();
        filteredCharts = charts;
        modal.classList.remove('show');
        renderCharts();
    }

    // Auth UI
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const currentUserSpan = document.getElementById('currentUser');

    loginBtn.addEventListener('click', () => showAuthForm('login'));
    registerBtn.addEventListener('click', () => showAuthForm('register'));
    logoutBtn.addEventListener('click', () => { logout(); });

    function showAuthForm(mode) {
        modalBody.innerHTML = `
            <h2>${mode === 'login' ? 'Se connecter' : "S'inscrire"}</h2>
            <div style="margin-top:10px;">
                <input id="authUser" placeholder="Nom d'utilisateur" style="width:100%; padding:10px; margin-bottom:8px;">
                <input id="authPass" type="password" placeholder="Mot de passe" style="width:100%; padding:10px; margin-bottom:8px;">
                <div style="display:flex; gap:8px;">
                    <button id="authSubmit" style="background:#27ae60; color:white; padding:10px 16px; border:none; border-radius:5px;">${mode === 'login' ? 'Connexion' : 'Créer le compte'}</button>
                    <button id="authCancel" style="background:#95a5a6; color:white; padding:10px 16px; border:none; border-radius:5px;">Annuler</button>
                </div>
            </div>
        `;
        modal.classList.add('show');
        document.getElementById('authCancel').addEventListener('click', () => modal.classList.remove('show'));
        document.getElementById('authSubmit').addEventListener('click', () => {
            const u = document.getElementById('authUser').value.trim();
            const p = document.getElementById('authPass').value;
            if (!u || !p) { alert('Veuillez remplir tous les champs'); return; }
            if (mode === 'register') {
                if (users[u]) { alert('Nom d\'utilisateur déjà pris'); return; }
                users[u] = { password: p };
                localStorage.setItem('users', JSON.stringify(users));
                currentUser = u;
                localStorage.setItem('currentUser', currentUser);
                modal.classList.remove('show');
                updateUserUI();
                alert('Compte créé et connecté');
            } else {
                if (!users[u] || users[u].password !== p) { alert('Identifiants invalides'); return; }
                currentUser = u;
                localStorage.setItem('currentUser', currentUser);
                modal.classList.remove('show');
                updateUserUI();
                alert('Connecté');
            }
        });
    }

    function logout() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateUserUI();
    }

    function updateUserUI() {
        if (currentUser) {
            currentUserSpan.style.display = 'inline-block';
            currentUserSpan.textContent = currentUser;
            loginBtn.style.display = 'none';
            registerBtn.style.display = 'none';
            logoutBtn.style.display = 'inline-block';
        } else {
            currentUserSpan.style.display = 'none';
            currentUserSpan.textContent = '';
            loginBtn.style.display = 'inline-block';
            registerBtn.style.display = 'inline-block';
            logoutBtn.style.display = 'none';
        }
    }

    // Add chart handler with file upload (requires login)
    const addChartBtn = document.getElementById('addChartBtn');
    addChartBtn.addEventListener('click', () => {
        const name = document.getElementById('chartName').value.trim();
        const airport = document.getElementById('chartAirport').value.trim();
        const desc = document.getElementById('chartDescription').value.trim();
        const category = document.getElementById('chartCategory').value.trim();
        const fileInput = document.getElementById('chartFile');

        if (!currentUser) { alert('Vous devez être connecté pour ajouter une carte'); return; }
        if (!name || !airport || !desc || !category) { alert('Veuillez remplir tous les champs'); return; }

        const file = fileInput.files && fileInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const dataUrl = e.target.result;
                const newChart = {
                    id: Date.now(), name, airport, description: desc, category,
                    owner: currentUser,
                    fileData: dataUrl,
                    fileName: file.name,
                    fileType: file.type
                };
                charts.push(newChart);
                saveCharts();
                updateAirportFilter();
                updateChartAirportSelect();
                alert('Carte ajoutée avec fichier');
                clearAddForm();
                showPage('charts');
                renderCharts();
            };
            reader.readAsDataURL(file);
        } else {
            const newChart = { id: Date.now(), name, airport, description: desc, category, owner: currentUser };
            charts.push(newChart);
            saveCharts();
            updateAirportFilter();
            updateChartAirportSelect();
            alert('Carte ajoutée');
            clearAddForm();
            showPage('charts');
            renderCharts();
        }
    });

    function clearAddForm() {
        document.getElementById('chartName').value = '';
        document.getElementById('chartAirport').value = '';
        document.getElementById('chartDescription').value = '';
        document.getElementById('chartCategory').value = '';
        document.getElementById('chartFile').value = '';
    }

    // Close modal
    closeBtn.addEventListener('click', () => modal.classList.remove('show'));

    // Filtres pour la page cartes
    const filterAirport = document.getElementById('filterAirport');
    const filterCategory = document.getElementById('filterCategory');
    const resetFilters = document.getElementById('resetFilters');
    
    if (filterAirport) filterAirport.addEventListener('change', filterCharts);
    if (filterCategory) filterCategory.addEventListener('change', filterCharts);
    if (resetFilters) resetFilters.addEventListener('click', () => {
        if (filterAirport) filterAirport.value = '';
        if (filterCategory) filterCategory.value = '';
        filteredCharts = [...charts];
        renderCharts();
    });

    // Initial render
    setupNavigation();
    updateUserUI();
    updateAirportFilter();
    updateChartAirportSelect();
    renderCharts();
    }

})();
