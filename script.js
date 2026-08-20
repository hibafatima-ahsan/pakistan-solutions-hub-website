// script.js
// Data Store
const dataStore = {
    issues: [
        {
            id: 1,
            title: "Water Scarcity in Karachi",
            category: "Infrastructure",
            city: "Karachi",
            description: "Severe water shortage affecting millions in residential areas.",
            priority: 9,
            votes: 145,
            date: "2026-07-10",
            solved: false
        },
        {
            id: 2,
            title: "School Infrastructure Collapse",
            category: "Education",
            city: "Multan",
            description: "Multiple government schools with unsafe buildings and no basic facilities.",
            priority: 8,
            votes: 98,
            date: "2026-07-15",
            solved: false
        },
        {
            id: 3,
            title: "Air Quality Crisis in Lahore",
            category: "Environment",
            city: "Lahore",
            description: "Hazardous AQI levels causing respiratory illnesses.",
            priority: 7,
            votes: 210,
            date: "2026-07-18",
            solved: false
        },
        {
            id: 4,
            title: "Inflation & Food Insecurity",
            category: "Economy",
            city: "Islamabad",
            description: "Rising prices making basic food items unaffordable for low-income families.",
            priority: 9,
            votes: 320,
            date: "2026-07-05",
            solved: false
        },
        {
            id: 5,
            title: "Healthcare Staff Shortage",
            category: "Healthcare",
            city: "Peshawar",
            description: "Critical shortage of doctors and nurses in public hospitals.",
            priority: 8,
            votes: 76,
            date: "2026-07-20",
            solved: false
        }
    ],
    solutions: [
        {
            id: 101,
            title: "Rainwater Harvesting Initiative",
            category: "Infrastructure",
            description: "Implement large-scale rainwater harvesting systems in urban areas to reduce water scarcity.",
            votes: 82
        },
        {
            id: 102,
            title: "Public School Rehabilitation Program",
            category: "Education",
            description: "Use federal funds to rebuild and equip 100+ government schools with modern facilities.",
            votes: 65
        },
        {
            id: 103,
            title: "Green Energy for Smog Reduction",
            category: "Environment",
            description: "Subsidize electric vehicles and convert brick kilns to cleaner technology.",
            votes: 93
        },
        {
            id: 104,
            title: "Subsidy Reform & Direct Cash Transfers",
            category: "Economy",
            description: "Targeted subsidies through digital wallets to protect the most vulnerable.",
            votes: 110
        },
        {
            id: 105,
            title: "Telemedicine & Mobile Health Units",
            category: "Healthcare",
            description: "Deploy mobile clinics and telemedicine services to rural and remote areas.",
            votes: 57
        },
        {
            id: 106,
            title: "Community Policing & Dialogue",
            category: "Security",
            description: "Establish community police committees to rebuild trust and prevent crime.",
            votes: 44
        }
    ],
    nextIssueId: 6,
    nextSolutionId: 107
};

// DOM references
const tabs = document.querySelectorAll('.nav-btn');
const tabContents = document.querySelectorAll('.tab-content');
const issueListEl = document.getElementById('issueList');
const totalIssuesEl = document.getElementById('totalIssues');
const activeSolutionsEl = document.getElementById('activeSolutions');
const mostUrgentEl = document.getElementById('mostUrgent');
const totalVotesEl = document.getElementById('totalVotes');
const issueForm = document.getElementById('issueForm');
const solutionsListEl = document.getElementById('solutionsList');
const filterBtns = document.querySelectorAll('.filter-btn');
const highlightIssues = document.getElementById('highlightIssues');
const highlightVotes = document.getElementById('highlightVotes');
const highlightSolutions = document.getElementById('highlightSolutions');

// Chart instance
let priorityChart = null;

// ---------- UI Functions ----------
function renderDashboard() {
    // Stats
    const total = dataStore.issues.length;
    const solutions = dataStore.solutions.length;
    const totalVotes = dataStore.issues.reduce((sum, i) => sum + i.votes, 0);
    const mostUrgent = dataStore.issues.length > 0 
        ? dataStore.issues.reduce((a, b) => a.priority > b.priority ? a : b).title 
        : 'N/A';

    totalIssuesEl.textContent = total;
    activeSolutionsEl.textContent = solutions;
    mostUrgentEl.textContent = mostUrgent;
    totalVotesEl.textContent = totalVotes;

    // Top issues list
    const sorted = [...dataStore.issues].sort((a, b) => b.priority - a.priority).slice(0, 5);
    issueListEl.innerHTML = sorted.map(issue => {
        const priorityClass = issue.priority >= 8 ? 'priority-high' : issue.priority >= 5 ? 'priority-medium' : 'priority-low';
        return `<li>
            <span class="issue-title">${issue.title}</span>
            <span class="issue-meta">
                <span>${issue.category}</span>
                <span>${issue.city}</span>
                <span class="issue-priority ${priorityClass}">Priority ${issue.priority}</span>
                <span>👍 ${issue.votes}</span>
            </span>
        </li>`;
    }).join('');

    // Chart
    const categories = ['Infrastructure', 'Education', 'Healthcare', 'Economy', 'Environment', 'Security', 'Governance'];
    const counts = categories.map(cat => 
        dataStore.issues.filter(i => i.category === cat).length
    );

    const ctx = document.getElementById('priorityChart').getContext('2d');
    if (priorityChart) priorityChart.destroy();
    priorityChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: categories,
            datasets: [{
                label: 'Issues by Category',
                data: counts,
                backgroundColor: ['#1a3a5c', '#2d6a4f', '#e67e22', '#2980b9', '#27ae60', '#8e44ad', '#d35400'],
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Update highlights
    highlightIssues.textContent = total;
    highlightVotes.textContent = totalVotes;
    highlightSolutions.textContent = solutions;
}

function renderSolutions(filter = 'all') {
    const filtered = filter === 'all' 
        ? dataStore.solutions 
        : dataStore.solutions.filter(s => s.category === filter);
    
    solutionsListEl.innerHTML = filtered.map(sol => `
        <div class="solution-card">
            <span class="solution-category">${sol.category}</span>
            <h3>${sol.title}</h3>
            <p>${sol.description}</p>
            <div style="margin-top:12px;font-weight:600;color:#1a3a5c;">👍 ${sol.votes} votes</div>
        </div>
    `).join('') || '<p style="grid-column:1/-1;text-align:center;color:#5a6b7e;">No solutions in this category yet.</p>';
}

// ---------- Event Handlers ----------
function switchTab(tabId) {
    tabs.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    tabContents.forEach(content => {
        content.classList.toggle('active', content.id === tabId);
    });
    if (tabId === 'dashboard') renderDashboard();
    if (tabId === 'solutions') renderSolutions(getActiveFilter());
}

function getActiveFilter() {
    const activeBtn = document.querySelector('.filter-btn.active');
    return activeBtn ? activeBtn.dataset.filter : 'all';
}

// Tab switching
tabs.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// Filter solutions
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderSolutions(btn.dataset.filter);
    });
});

// Form submission
issueForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('issueTitle').value.trim();
    const category = document.getElementById('issueCategory').value;
    const city = document.getElementById('issueCity').value.trim();
    const description = document.getElementById('issueDescription').value.trim();
    const priority = parseInt(document.getElementById('issuePriority').value);

    if (!title || !category || !city || !description || isNaN(priority)) {
        alert('Please fill all fields correctly.');
        return;
    }

    const newIssue = {
        id: dataStore.nextIssueId++,
        title,
        category,
        city,
        description,
        priority,
        votes: 0,
        date: new Date().toISOString().split('T')[0],
        solved: false
    };

    dataStore.issues.push(newIssue);
    issueForm.reset();
    document.getElementById('issuePriority').value = 5;
    alert('✅ Issue reported successfully!');
    switchTab('dashboard');
});

// ---------- Init ----------
renderDashboard();
renderSolutions('all');
switchTab('dashboard');

// Auto-refresh dashboard every 60 seconds (simulate live)
setInterval(() => {
    if (document.getElementById('dashboard').classList.contains('active')) {
        renderDashboard();
    }
}, 60000);