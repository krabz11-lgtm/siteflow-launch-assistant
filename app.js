// DOM Elements
const pageContainer = document.getElementById('page-container');
const navButtons = document.querySelectorAll('.nav-btn');
const whatsappFloat = document.querySelector('.whatsapp-float');

// Routes
const routes = {
    welcome: 'welcome',
    business: 'business',
    checklist: 'checklist',
    brief: 'brief',
    seo: 'seo',
    report: 'report',
    sample: 'sample',
    ready: 'ready'
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Load saved data
    loadData();

    // Set up event listeners
    setupEventListeners();

    // Set initial route
    const savedRoute = localStorage.getItem('currentRoute') || routes.welcome;
    navigateTo(savedRoute);
});

// Load data from localStorage
function loadData() {
    const savedData = localStorage.getItem('siteflowData');
    if (savedData) {
        window.siteflowData = JSON.parse(savedData);
    } else {
        window.siteflowData = {
            businessType: '',
            businessName: '',
            city: '',
            whatsapp: '',
            email: '',
            services: [],
            hasBookings: false,
            checklist: {},
            createdAt: new Date().toISOString()
        };
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('siteflowData', JSON.stringify(window.siteflowData));
    localStorage.setItem('currentRoute', window.currentRoute);
}

// Set up event listeners
function setupEventListeners() {
    // Navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const route = button.dataset.route;
            navigateTo(route);
        });
    });

    // WhatsApp button
    whatsappFloat.addEventListener('click', (e) => {
        e.preventDefault();
        const message = encodeURIComponent("Hello, I need help with my website launch");
        window.open(`https://wa.me/27693627352?text=${message}`, '_blank');
    });
}

// Navigate to a specific route
function navigateTo(route) {
    // Update current route
    window.currentRoute = route;

    // Update active nav button
    navButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.route === route);
    });

    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(route);
    if (targetPage) {
        targetPage.classList.add('active');
        renderPage(route);
    }
}

// Render the appropriate page
function renderPage(route) {
    switch (route) {
        case routes.welcome:
            renderWelcomePage();
            break;
        case routes.business:
            renderBusinessPage();
            break;
        case routes.checklist:
            renderChecklistPage();
            break;
        case routes.brief:
            renderBriefPage();
            break;
        case routes.seo:
            renderSeoPage();
            break;
        case routes.report:
            renderReportPage();
            break;
        case routes.sample:
            renderSamplePage();
            break;
        case routes.ready:
            renderReadyPage();
            break;
    }
}

// Render Welcome Page
function renderWelcomePage() {
    const welcomePage = document.getElementById('welcome');
    const hasSavedData = !!localStorage.getItem('siteflowData');

    let welcomeHTML = `
        <div class="card">
            <h2>Get your business website ready in simple steps</h2>
            <p>Choose your business type and get a clear checklist, website brief, and SEO copy.</p>

            <p>We help these types of businesses get online:</p>
            <ul>
                <li>Salons and barbershops</li>
                <li>Restaurants and cafes</li>
                <li>Medical clinics and doctors</li>
                <li>Law firms and attorneys</li>
                <li>Retail shops and boutiques</li>
                <li>Photographers</li>
                <li>Event venues</li>
            </ul>

            <div class="how-it-works">
                <h3>How it works:</h3>
                <ol>
                    <li>Tell us about your business</li>
                    <li>Get your personalized checklist</li>
                    <li>Complete the checklist before launch</li>
                    <li>Get your website brief and SEO copy</li>
                    <li>Launch your website and get monthly reports</li>
                </ol>
            </div>
        </div>
    `;

    if (hasSavedData) {
        welcomeHTML += `
            <div class="card">
                <h3>Welcome back!</h3>
                <p>You have saved progress. Continue where you left off.</p>
                <button class="btn" onclick="navigateTo('business')">Continue my checklist</button>
            </div>
        `;
    }

    welcomeHTML += `
        <div class="card">
            <button class="btn" onclick="navigateTo('business')">Start my checklist</button>
            <button class="btn btn-secondary" onclick="navigateTo('sample')">See sample report</button>
        </div>
    `;

    welcomePage.innerHTML = welcomeHTML;
}

// Render Business Page
function renderBusinessPage() {
    const businessPage = document.getElementById('business');

    const businessTypes = [
        { value: 'salon', label: 'Hair salon / Barber shop' },
        { value: 'restaurant', label: 'Restaurant / Cafe' },
        { value: 'clinic', label: 'Medical clinic / Doctor' },
        { value: 'law', label: 'Law firm / Attorney' },
        { value: 'shop', label: 'Retail shop / Boutique' },
        { value: 'photographer', label: 'Photographer' },
        { value: 'venue', label: 'Event venue' }
    ];

    const serviceSuggestions = {
        salon: ['Haircuts', 'Hair treatments', 'Hair coloring', 'Braiding', 'Manicures', 'Pedicures'],
        restaurant: ['Fine dining', 'Casual dining', 'Takeaway', 'Catering', 'Events', 'Private dining'],
        clinic: ['General consultations', 'Specialist consultations', 'Check-ups', 'Vaccinations', 'Minor procedures'],
        law: ['Divorce cases', 'Criminal defense', 'Property law', 'Contract review', 'Business law'],
        shop: ['Clothing', 'Accessories', 'Home goods', 'Gifts', 'Stationery'],
        photographer: ['Weddings', 'Portraits', 'Events', 'Product photography', 'Family photos'],
        venue: ['Weddings', 'Conferences', 'Parties', 'Meetings', 'Workshops']
    };

    let html = `
        <div class="card">
            <h2>Tell us about your business</h2>
            <form id="business-form">
                <div class="form-group">
                    <label for="business-type">Business type</label>
                    <select id="business-type" required>
                        <option value="">Select your business type</option>
    `;

    businessTypes.forEach(type => {
        const selected = window.siteflowData.businessType === type.value ? 'selected' : '';
        html += `<option value="${type.value}" ${selected}>${type.label}</option>`;
    });

    html += `
                    </select>
                </div>

                <div class="form-group">
                    <label for="business-name">Business name</label>
                    <input type="text" id="business-name" value="${window.siteflowData.businessName || ''}" required>
                </div>

                <div class="form-group">
                    <label for="city">City or area</label>
                    <input type="text" id="city" value="${window.siteflowData.city || ''}" required>
                </div>

                <div class="form-group">
                    <label for="whatsapp">WhatsApp number (for client communication)</label>
                    <input type="tel" id="whatsapp" value="${window.siteflowData.whatsapp || ''}" placeholder="e.g. 27693627352" required>
                </div>

                <div class="form-group">
                    <label for="email">Email address</label>
                    <input type="email" id="email" value="${window.siteflowData.email || ''}" required>
                </
