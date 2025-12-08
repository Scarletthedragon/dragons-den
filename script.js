// ===== Platform Data =====
const platforms = [
    {
        id: 1,
        title: '1.1. Scratch',
        description: 'MIT radīta vizuāla bloku programmēšanas vide ar lielu publisku projektu galeriju.',
        details: {
            audience: 'Bērni ~8–14, skolotāji, pašmācītāji',
            features: 'Drag-&-drop bloki, projekta publicēšana galerijā, komentāri un kopienas dalīšanās',
            value: 'Ļoti vienkārši sākt; labs radošumam un pamatkoncepciju apguvei',
            limitations: 'Mazāka paplašināmība uz profesionālu kodu; publiska galerija prasa moderāciju',
            takeaway: 'Zems ieejas slieksnis, galerija un sociālā dalīšanās'
        },
        icon: '🎨',
        color: '#9b59b6'
    },
    {
        id: 2,
        title: '1.2. Microsoft MakeCode',
        description: 'Hibrīdredaktors — bloki + teksta kods (JavaScript/Python), spēcīga ierīču atbalsta integrācija.',
        details: {
            audience: 'STEM orientēti skolēni, hobijisti, skolotāji darbam ar ierīcēm',
            features: 'Bloku redaktors, momentāna pāreja uz teksta kodu, ierīču emulācija/preview',
            value: 'Viegli pāriet no vizuālās domāšanas uz tekstu; labs eksperimentiem ar fiziskām ierīcēm',
            limitations: 'Nav fokusa uz tīmekļa spēļu kopienu; ierobežotāks sociālais slānis',
            takeaway: 'Nodrošināt ceļu uz tekstuālo kodu un paplašināmu bloku arhitektūru'
        },
        icon: '💻',
        color: '#e74c3c'
    },
    {
        id: 3,
        title: '1.3. Tynker',
        description: 'Komerciāla izglītības platforma ar kursiem, skolotāju rīkiem un B2B licencēm.',
        details: {
            audience: 'Skolas, maksas kursu lietotāji, skolotāji',
            features: 'Strukturēti kursi, klases pārvaldība, atskaites, bloku un teksta mācīšanās ceļi',
            value: 'Labi pielāgota skolu vajadzībām; gatavi mācību plāni un administratīvie rīki',
            limitations: 'Daļa satura maksas; mazāka atvērtība kopienai salīdzinājumā ar Scratch',
            takeaway: 'Skolu/klases rīki kā premium modulis un freemium monetizācijas modelis'
        },
        icon: '🎓',
        color: '#3498db'
    }
];

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    renderPlatformCards();
    initializeSidebar();
});

// ===== Event Listeners =====
function initializeEventListeners() {
    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    darkModeToggle.addEventListener('click', toggleDarkMode);

    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }

    // Modal close button
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
}

// ===== Dark Mode =====
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    const darkModeToggle = document.getElementById('darkModeToggle');
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
}

// Load dark mode preference
const savedDarkMode = localStorage.getItem('darkMode');
if (savedDarkMode === 'true') {
    document.body.classList.add('dark-mode');
    document.getElementById('darkModeToggle').textContent = '☀️';
}

// ===== Render Platform Cards =====
function renderPlatformCards() {
    const cardsContainer = document.getElementById('cardsContainer');
    if (!cardsContainer) return;

    cardsContainer.innerHTML = platforms.map(platform => `
        <div class="card" style="border-top: 4px solid ${platform.color}">
            <div class="card-content">
                <div style="font-size: 3rem; text-align: center; margin-bottom: 1rem;">${platform.icon}</div>
                <h3>${platform.title}</h3>
                <p>${platform.description}</p>
                <div class="card-buttons">
                    <button class="card-btn learn-more-btn" onclick="openPlatformModal(${platform.id})">Uzzināt vairāk</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== Modal Functions =====
function openPlatformModal(platformId) {
    const platform = platforms.find(p => p.id === platformId);
    if (!platform) return;

    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modalContent');

    document.getElementById('modalTitle').textContent = platform.title;
    
    modalContent.innerHTML = `
        <div style="font-size: 4rem; text-align: center; margin-bottom: 1.5rem;">${platform.icon}</div>
        <p style="font-size: 1.1rem; margin-bottom: 1.5rem; line-height: 1.8;">${platform.description}</p>
        
        <div style="background: rgba(155, 89, 182, 0.1); padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
            <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">👥 Mērķauditorija:</h4>
            <p>${platform.details.audience}</p>
        </div>
        
        <div style="background: rgba(155, 89, 182, 0.1); padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
            <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">✨ Galvenās funkcijas:</h4>
            <p>${platform.details.features}</p>
        </div>
        
        <div style="background: rgba(155, 89, 182, 0.1); padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
            <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">📚 Pedagoģiskā vērtība:</h4>
            <p>${platform.details.value}</p>
        </div>
        
        <div style="background: rgba(231, 76, 60, 0.1); padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
            <h4 style="color: var(--secondary-color); margin-bottom: 0.5rem;">⚠️ Ierobežojumi:</h4>
            <p>${platform.details.limitations}</p>
        </div>
        
        <div style="background: rgba(52, 152, 219, 0.1); padding: 1.5rem; border-radius: 10px;">
            <h4 style="color: var(--tertiary-color); margin-bottom: 0.5rem;">💡 Ko ņemt Dragons Den:</h4>
            <p>${platform.details.takeaway}</p>
        </div>
    `;

    modal.classList.add('show');
}

// ===== Contact Form Validation =====
function handleContactFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const subject = document.getElementById('subject');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const subjectError = document.getElementById('subjectError');
    const successMessage = document.getElementById('successMessage');

    // Clear previous errors
    if (nameError) nameError.textContent = '';
    if (emailError) emailError.textContent = '';
    if (messageError) messageError.textContent = '';
    if (subjectError) subjectError.textContent = '';
    if (successMessage) {
        successMessage.textContent = '';
        successMessage.classList.remove('show');
    }

    name.classList.remove('error');
    email.classList.remove('error');
    message.classList.remove('error');
    if (subject) subject.classList.remove('error');

    let isValid = true;

    // Validate name
    if (name.value.trim() === '') {
        if (nameError) nameError.textContent = 'Vārds ir obligāts!';
        name.classList.add('error');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
        if (emailError) emailError.textContent = 'E-pasts ir obligāts!';
        email.classList.add('error');
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
        if (emailError) emailError.textContent = 'E-pasta adrese nav derīga!';
        email.classList.add('error');
        isValid = false;
    }

    // Validate subject (if exists on contact page)
    if (subject && subject.value.trim() === '') {
        if (subjectError) subjectError.textContent = 'Temats ir obligāts!';
        subject.classList.add('error');
        isValid = false;
    }

    // Validate message
    if (message.value.trim() === '') {
        if (messageError) messageError.textContent = 'Ziņojums ir obligāts!';
        message.classList.add('error');
        isValid = false;
    }

    // If valid, show success message
    if (isValid && successMessage) {
        successMessage.textContent = '✓ Paldies! Jūsu ziņojums ir veiksmīgi nosūtīts.';
        successMessage.classList.add('show');

        // Reset form after 3 seconds
        setTimeout(() => {
            e.target.reset();
            successMessage.classList.remove('show');
        }, 3000);
    }
}

// ===== Smooth Scrolling for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== NEWS API DASHBOARD =====

const NEWS_API_KEY = 'f2d0e80d1cc04bd28bfbe11f64c2eda6'; // Free API key
const NEWS_API_URL = 'https://newsapi.org/v2/everything';
const HISTORY_KEY = 'newsSearchHistory';
const MAX_HISTORY = 5;

// ===== Initialize Dashboard =====
function initializeDashboard() {
    const searchBtn = document.getElementById('searchNewsBtn');
    const searchInput = document.getElementById('newsSearchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => searchNews());
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchNews();
        });
        
        loadSearchHistory();
        // Load default news on page load
        searchNews('technology');
    }
}

// ===== Search News Function =====
async function searchNews(query = null) {
    const searchInput = document.getElementById('newsSearchInput');
    const searchQuery = query || searchInput.value.trim();
    
    if (!searchQuery) {
        showError('Lūdzu, ievadiet meklēšanas vārdu!');
        return;
    }
    
    // Show loading indicator
    showLoading(true);
    hideError();
    
    try {
        const url = `${NEWS_API_URL}?q=${encodeURIComponent(searchQuery)}&apiKey=${NEWS_API_KEY}&language=en&pageSize=12&sortBy=publishedAt`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.status === 'ok' && data.articles && data.articles.length > 0) {
            displayNews(data.articles);
            saveToHistory(searchQuery);
            searchInput.value = '';
        } else {
            showError('Dati nav pieejami. Mēģiniet citu meklēšanas vārdu.');
        }
        
    } catch (error) {
        console.error('Error fetching news:', error);
        showError('Kļūda ielādējot ziņas. Lūdzu, mēģiniet vēlreiz.');
    } finally {
        showLoading(false);
    }
}

// ===== Display News Cards =====
function displayNews(articles) {
    const newsGrid = document.getElementById('newsGrid');
    
    newsGrid.innerHTML = articles.map((article, index) => {
        const imageUrl = article.urlToImage || 'https://via.placeholder.com/400x300/9b59b6/ffffff?text=No+Image';
        const title = article.title || 'Nav nosaukuma';
        const description = article.description || 'Nav apraksta';
        const source = article.source.name || 'Nezināms avots';
        const publishedDate = new Date(article.publishedAt).toLocaleDateString('lv-LV');
        const url = article.url;
        
        return `
            <div class="news-card" style="animation-delay: ${index * 0.1}s">
                <div class="news-image-container">
                    <img src="${imageUrl}" alt="${title}" class="news-image" onerror="this.src='https://via.placeholder.com/400x300/9b59b6/ffffff?text=No+Image'">
                    <div class="news-source">${source}</div>
                </div>
                <div class="news-content">
                    <h3 class="news-title">${title}</h3>
                    <p class="news-description">${description.substring(0, 150)}...</p>
                    <div class="news-footer">
                        <span class="news-date">📅 ${publishedDate}</span>
                        <a href="${url}" target="_blank" rel="noopener noreferrer" class="news-link">
                            Lasīt vairāk →
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ===== Loading Indicator =====
function showLoading(show) {
    const loadingIndicator = document.getElementById('loadingIndicator');
    if (loadingIndicator) {
        loadingIndicator.style.display = show ? 'flex' : 'none';
    }
}

// ===== Error Display =====
function showError(message) {
    const errorBox = document.getElementById('errorBox');
    const errorText = document.getElementById('errorText');
    
    if (errorBox && errorText) {
        errorText.textContent = message;
        errorBox.style.display = 'flex';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            errorBox.style.display = 'none';
        }, 5000);
    }
}

function hideError() {
    const errorBox = document.getElementById('errorBox');
    if (errorBox) {
        errorBox.style.display = 'none';
    }
}

// ===== Search History Management =====
function saveToHistory(query) {
    let history = getSearchHistory();
    
    // Remove if already exists
    history = history.filter(item => item.toLowerCase() !== query.toLowerCase());
    
    // Add to beginning
    history.unshift(query);
    
    // Keep only last MAX_HISTORY items
    if (history.length > MAX_HISTORY) {
        history = history.slice(0, MAX_HISTORY);
    }
    
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    loadSearchHistory();
}

function getSearchHistory() {
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
}

function loadSearchHistory() {
    const historyList = document.getElementById('historyList');
    const history = getSearchHistory();
    
    if (!historyList) return;
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="no-history">Nav meklēšanas vēstures</p>';
        return;
    }
    
    historyList.innerHTML = history.map(query => `
        <button class="history-item" onclick="searchNews('${query}')">
            🔍 ${query}
        </button>
    `).join('');
}

function clearHistory() {
    localStorage.removeItem(HISTORY_KEY);
    loadSearchHistory();
}

// ===== Initialize Dashboard when DOM loads =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDashboard);
} else {
    initializeDashboard();
}

// ===== Sidebar Toggle =====
function initializeSidebar() {
    const sidebar = document.getElementById('dashboardSidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarOpenBtn = document.getElementById('sidebarOpenBtn');
    const mainContent = document.querySelector('.main-with-sidebar');

    if (!sidebar || !sidebarToggle || !sidebarOpenBtn) return;

    // Start with sidebar closed
    sidebar.classList.add('closed');
    sidebarOpenBtn.classList.add('show');
    if (mainContent) {
        mainContent.style.marginRight = '0';
        mainContent.classList.remove('main-with-sidebar');
    }

    // Close sidebar
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.add('closed');
        sidebarOpenBtn.classList.add('show');
        if (mainContent) {
            mainContent.style.marginRight = '0';
            mainContent.classList.remove('main-with-sidebar');
        }
    });

    // Open sidebar
    sidebarOpenBtn.addEventListener('click', () => {
        sidebar.classList.remove('closed');
        sidebarOpenBtn.classList.remove('show');
        if (mainContent) {
            mainContent.classList.add('main-with-sidebar');
            if (window.innerWidth > 1200) {
                mainContent.style.marginRight = window.innerWidth > 1400 ? '420px' : '370px';
            }
        }
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 1200) {
            if (mainContent) {
                mainContent.style.marginRight = '0';
            }
        } else if (!sidebar.classList.contains('closed')) {
            if (mainContent) {
                mainContent.style.marginRight = window.innerWidth > 1400 ? '420px' : '370px';
            }
        }
    });
}
