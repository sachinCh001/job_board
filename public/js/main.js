document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Load featured jobs in ticker
    loadFeaturedJobs();
    
    // Load latest jobs
    loadLatestJobs();
    
    // Load latest results
    loadLatestResults();
    
    // Load admit cards
    loadAdmitCards();
    
    // Load board results
    loadBoardResults();
    
    // Setup search functionality
    setupSearch();
    
    // Setup newsletter subscription
    setupNewsletter();
    
    // Pause ticker on hover
    setupTickerHover();
});

// Function to load featured jobs in ticker
function loadFeaturedJobs() {
    const ticker = document.getElementById('ticker');
    
    // Sample data - in a real app, this would come from an API
    const featuredJobs = [
        { title: 'UPSC Civil Services 2024', posts: '896', lastDate: '21/02/2024' },
        { title: 'SSC CGL 2023', posts: '7500', lastDate: '10/12/2023' },
        { title: 'IBPS PO 2023', posts: '4335', lastDate: '10/11/2023' },
        { title: 'RRB Group D 2023', posts: '103769', lastDate: '01/12/2023' },
        { title: 'SBI Clerk 2023', posts: '8283', lastDate: '20/11/2023' },
        { title: 'IBPS Clerk 2023', posts: '7890', lastDate: '25/11/2023' },
        { title: 'RRB NTPC 2023', posts: '35281', lastDate: '15/12/2023' },
        { title: 'SSC CHSL 2023', posts: '4500', lastDate: '05/12/2023' },
        { title: 'UPSC NDA 2024', posts: '400', lastDate: '15/01/2024' },
        { title: 'CTET December 2023', posts: 'Various', lastDate: '25/11/2023' }
    ];
    
    // Create ticker items
    let tickerHTML = '';
    
    // First set of jobs
    featuredJobs.forEach(job => {
        tickerHTML += `
            <div class="ticker-item" onclick="viewJobDetails('${job.title}')">
                <h3>${job.title}</h3>
                <div class="ticker-info">
                    <span><i class="fas fa-briefcase"></i> ${job.posts} Posts</span>
                    <span><i class="fas fa-calendar-alt"></i> ${job.lastDate}</span>
                </div>
            </div>
        `;
    });
    
    // Duplicate jobs for seamless scrolling
    featuredJobs.forEach(job => {
        tickerHTML += `
            <div class="ticker-item" onclick="viewJobDetails('${job.title}')">
                <h3>${job.title}</h3>
                <div class="ticker-info">
                    <span><i class="fas fa-briefcase"></i> ${job.posts} Posts</span>
                    <span><i class="fas fa-calendar-alt"></i> ${job.lastDate}</span>
                </div>
            </div>
        `;
    });
    
    ticker.innerHTML = tickerHTML;
}

// Function to load latest jobs
function loadLatestJobs() {
    const latestJobsList = document.getElementById('latestJobs');
    
    // Sample data - in a real app, this would come from an API
    const latestJobs = [
        { title: 'RRB Group D Recruitment 2023 - 103769 Vacancies', date: '12/10/2023' },
        { title: 'SSC CGL 2023 Notification - 7500 Posts', date: '10/10/2023' },
        { title: 'UPSC Civil Services 2024 - 896 Vacancies', date: '08/10/2023' },
        { title: 'IBPS PO 2023 - 4335 Probationary Officer Posts', date: '05/10/2023' },
        { title: 'SBI Clerk 2023 - 8283 Vacancies', date: '03/10/2023' }
    ];
    
    let jobsHTML = '';
    
    latestJobs.forEach(job => {
        jobsHTML += `
            <li>
                <a href="#" onclick="viewJobDetails('${job.title}')">
                    <span class="job-title">${job.title}</span>
                    <span class="job-date">${job.date}</span>
                </a>
            </li>
        `;
    });
    
    latestJobsList.innerHTML = jobsHTML;
}

// Function to load latest results
function loadLatestResults() {
    const latestResultsList = document.getElementById('latestResults');
    
    // Sample data - in a real app, this would come from an API
    const latestResults = [
        { title: 'SSC CHSL Tier 1 Result 2023', date: '15/10/2023' },
        { title: 'UPSC Prelims Result 2023', date: '12/10/2023' },
        { title: 'RRB NTPC CBT 2 Result 2023', date: '10/10/2023' },
        { title: 'IBPS RRB Clerk Prelims Result 2023', date: '08/10/2023' },
        { title: 'KVS PGT Result 2023', date: '05/10/2023' }
    ];
    
    let resultsHTML = '';
    
    latestResults.forEach(result => {
        resultsHTML += `
            <li>
                <a href="#" onclick="viewResultDetails('${result.title}')">
                    <span class="job-title">${result.title}</span>
                    <span class="job-date">${result.date}</span>
                </a>
            </li>
        `;
    });
    
    latestResultsList.innerHTML = resultsHTML;
}

// Function to load admit cards
function loadAdmitCards() {
    const admitCardsList = document.getElementById('admitCards');
    
    // Sample data - in a real app, this would come from an API
    const admitCards = [
        { title: 'SSC CGL Tier 1 Admit Card 2023', date: '18/10/2023' },
        { title: 'RRB Group D Exam Date & City 2023', date: '16/10/2023' },
        { title: 'IBPS PO Prelims Admit Card 2023', date: '14/10/2023' },
        { title: 'UPSC NDA 2 Admit Card 2023', date: '12/10/2023' },
        { title: 'CTET December Admit Card 2023', date: '10/10/2023' }
    ];
    
    let cardsHTML = '';
    
    admitCards.forEach(card => {
        cardsHTML += `
            <li>
                <a href="#" onclick="viewAdmitCardDetails('${card.title}')">
                    <span class="job-title">${card.title}</span>
                    <span class="job-date">${card.date}</span>
                </a>
            </li>
        `;
    });
    
    admitCardsList.innerHTML = cardsHTML;
}

// Function to load board results
function loadBoardResults() {
    const boardResultsList = document.getElementById('boardResults');
    
    // Sample data - in a real app, this would come from an API
    const boardResults = [
        { title: 'CBSE 10th Result 2023', date: '20/10/2023' },
        { title: 'UP Board 12th Result 2023', date: '18/10/2023' },
        { title: 'Bihar Board 10th Result 2023', date: '15/10/2023' },
        { title: 'MP Board 12th Result 2023', date: '12/10/2023' },
        { title: 'Rajasthan Board 10th Result 2023', date: '10/10/2023' }
    ];
    
    let resultsHTML = '';
    
    boardResults.forEach(result => {
        resultsHTML += `
            <li>
                <a href="#" onclick="viewBoardResultDetails('${result.title}')">
                    <span class="job-title">${result.title}</span>
                    <span class="job-date">${result.date}</span>
                </a>
            </li>
        `;
    });
    
    boardResultsList.innerHTML = resultsHTML;
}

// Function to setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', function() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            // In a real app, this would redirect to a search results page
            alert(`Searching for: ${searchTerm}`);
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

// Function to setup newsletter subscription
function setupNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // In a real app, this would send the email to a server
        alert(`Thank you for subscribing with email: ${email}`);
        this.reset();
    });
}

// Function to pause ticker on hover
function setupTickerHover() {
    const ticker = document.getElementById('ticker');
    const tickerContainer = document.querySelector('.ticker-container');
    
    tickerContainer.addEventListener('mouseenter', function() {
        ticker.style.animationPlayState = 'paused';
    });
    
    tickerContainer.addEventListener('mouseleave', function() {
        ticker.style.animationPlayState = 'running';
    });
}

// Function to view job details
function viewJobDetails(jobTitle) {
    // In a real app, this would navigate to a job detail page
    alert(`Viewing details for: ${jobTitle}`);
}

// Function to view result details
function viewResultDetails(resultTitle) {
    // In a real app, this would navigate to a result detail page
    alert(`Viewing details for: ${resultTitle}`);
}

// Function to view admit card details
function viewAdmitCardDetails(cardTitle) {
    // In a real app, this would navigate to an admit card detail page
    alert(`Viewing details for: ${cardTitle}`);
}

// Function to view board result details
function viewBoardResultDetails(resultTitle) {
    // In a real app, this would navigate to a board result detail page
    alert(`Viewing details for: ${resultTitle}`);
}