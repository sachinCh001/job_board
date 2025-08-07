document.addEventListener('DOMContentLoaded', function() {
    // Load jobs data
    loadJobs();
    
    // Setup form submissions
    setupForms();
    
    // Setup modal close on outside click
    setupModalClose();
});

// Function to show different sections
function showSection(section) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => {
        sec.style.display = 'none';
    });
    
    // Show selected section
    const selectedSection = document.getElementById(`${section}-section`);
    if (selectedSection) {
        selectedSection.style.display = 'block';
    }
    
    // Update active menu item
    const menuItems = document.querySelectorAll('.sidebar-menu a');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load section-specific data
    switch(section) {
        case 'jobs':
            loadJobs();
            break;
        case 'results':
            loadResults();
            break;
        case 'admit-cards':
            loadAdmitCards();
            break;
        case 'board-results':
            loadBoardResults();
            break;
        case 'users':
            loadUsers();
            break;
        case 'ads':
            loadAds();
            break;
    }
}

// Function to load jobs
function loadJobs() {
    const jobsTableBody = document.getElementById('jobs-table-body');
    
    // Sample data - in a real app, this would come from an API
    const jobs = [
        { title: 'UPSC Civil Services 2024', posts: '896', lastDate: '21/02/2024', status: 'active' },
        { title: 'SSC CGL 2023', posts: '7,500', lastDate: '10/12/2023', status: 'active' },
        { title: 'IBPS PO 2023', posts: '4,335', lastDate: '10/11/2023', status: 'pending' },
        { title: 'RRB Group D 2023', posts: '103,769', lastDate: '01/12/2023', status: 'active' },
        { title: 'SBI Clerk 2023', posts: '8,283', lastDate: '20/11/2023', status: 'expired' }
    ];
    
    let jobsHTML = '';
    
    jobs.forEach(job => {
        jobsHTML += `
            <tr>
                <td>${job.title}</td>
                <td>${job.posts}</td>
                <td>${job.lastDate}</td>
                <td><span class="status ${job.status}">${job.status.charAt(0).toUpperCase() + job.status.slice(1)}</span></td>
                <td class="actions">
                    <button onclick="editJob('${job.title}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteJob('${job.title}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    
    jobsTableBody.innerHTML = jobsHTML;
}

// Function to load results
function loadResults() {
    const resultsTableBody = document.getElementById('results-table-body');
    
    // Sample data - in a real app, this would come from an API
    const results = [
        { title: 'SSC CHSL Tier 1 Result 2023', exam: 'SSC CHSL', date: '15/10/2023', status: 'active' },
        { title: 'UPSC Prelims Result 2023', exam: 'UPSC Civil Services', date: '12/10/2023', status: 'active' },
        { title: 'RRB NTPC CBT 2 Result 2023', exam: 'RRB NTPC', date: '10/10/2023', status: 'active' },
        { title: 'IBPS RRB Clerk Prelims Result 2023', exam: 'IBPS RRB', date: '08/10/2023', status: 'active' },
        { title: 'KVS PGT Result 2023', exam: 'KVS', date: '05/10/2023', status: 'active' }
    ];
    
    let resultsHTML = '';
    
    results.forEach(result => {
        resultsHTML += `
            <tr>
                <td>${result.title}</td>
                <td>${result.exam}</td>
                <td>${result.date}</td>
                <td><span class="status ${result.status}">${result.status.charAt(0).toUpperCase() + result.status.slice(1)}</span></td>
                <td class="actions">
                    <button onclick="editResult('${result.title}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteResult('${result.title}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    
    resultsTableBody.innerHTML = resultsHTML;
}

// Function to load admit cards
function loadAdmitCards() {
    const admitCardsTableBody = document.getElementById('admit-cards-table-body');
    
    // Sample data - in a real app, this would come from an API
    const admitCards = [
        { title: 'SSC CGL Tier 1 Admit Card 2023', exam: 'SSC CGL', date: '18/10/2023', status: 'active' },
        { title: 'RRB Group D Exam Date & City 2023', exam: 'RRB Group D', date: '16/10/2023', status: 'active' },
        { title: 'IBPS PO Prelims Admit Card 2023', exam: 'IBPS PO', date: '14/10/2023', status: 'active' },
        { title: 'UPSC NDA 2 Admit Card 2023', exam: 'UPSC NDA', date: '12/10/2023', status: 'active' },
        { title: 'CTET December Admit Card 2023', exam: 'CTET', date: '10/10/2023', status: 'active' }
    ];
    
    let cardsHTML = '';
    
    admitCards.forEach(card => {
        cardsHTML += `
            <tr>
                <td>${card.title}</td>
                <td>${card.exam}</td>
                <td>${card.date}</td>
                <td><span class="status ${card.status}">${card.status.charAt(0).toUpperCase() + card.status.slice(1)}</span></td>
                <td class="actions">
                    <button onclick="editAdmitCard('${card.title}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteAdmitCard('${card.title}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    
    admitCardsTableBody.innerHTML = cardsHTML;
}

// Function to load board results
function loadBoardResults() {
    const boardResultsTableBody = document.getElementById('board-results-table-body');
    
    // Sample data - in a real app, this would come from an API
    const boardResults = [
        { title: 'CBSE 10th Result 2023', board: 'CBSE', date: '20/10/2023', status: 'active' },
        { title: 'UP Board 12th Result 2023', board: 'UP Board', date: '18/10/2023', status: 'active' },
        { title: 'Bihar Board 10th Result 2023', board: 'Bihar Board', date: '15/10/2023', status: 'active' },
        { title: 'MP Board 12th Result 2023', board: 'MP Board', date: '12/10/2023', status: 'active' },
        { title: 'Rajasthan Board 10th Result 2023', board: 'Rajasthan Board', date: '10/10/2023', status: 'active' }
    ];
    
    let resultsHTML = '';
    
    boardResults.forEach(result => {
        resultsHTML += `
            <tr>
                <td>${result.title}</td>
                <td>${result.board}</td>
                <td>${result.date}</td>
                <td><span class="status ${result.status}">${result.status.charAt(0).toUpperCase() + result.status.slice(1)}</span></td>
                <td class="actions">
                    <button onclick="editBoardResult('${result.title}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteBoardResult('${result.title}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    
    boardResultsTableBody.innerHTML = resultsHTML;
}

// Function to load users
function loadUsers() {
    const usersTableBody = document.getElementById('users-table-body');
    
    // Sample data - in a real app, this would come from an API
    const users = [
        { name: 'Rahul Sharma', email: 'rahul@example.com', date: '12/10/2023', status: 'active' },
        { name: 'Priya Singh', email: 'priya@example.com', date: '10/10/2023', status: 'active' },
        { name: 'Amit Kumar', email: 'amit@example.com', date: '08/10/2023', status: 'active' },
        { name: 'Sneha Patel', email: 'sneha@example.com', date: '05/10/2023', status: 'pending' },
        { name: 'Vikram Reddy', email: 'vikram@example.com', date: '03/10/2023', status: 'active' }
    ];
    
    let usersHTML = '';
    
    users.forEach(user => {
        usersHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.date}</td>
                <td><span class="status ${user.status}">${user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span></td>
                <td class="actions">
                    <button onclick="editUser('${user.email}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteUser('${user.email}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    
    usersTableBody.innerHTML = usersHTML;
}

// Function to load ads
function loadAds() {
    const adsTableBody = document.getElementById('ads-table-body');
    
    // Sample data - in a real app, this would come from an API
    const ads = [
        { title: 'Google AdSense', type: 'Banner', position: 'Sidebar', status: 'active' },
        { title: 'Amazon Affiliate', type: 'Product', position: 'Content', status: 'active' },
        { title: 'Coaching Institute', type: 'Sponsored', position: 'Header', status: 'active' },
        { title: 'Book Store', type: 'Affiliate', position: 'Footer', status: 'pending' },
        { title: 'Job Portal', type: 'Sponsored', position: 'Sidebar', status: 'active' }
    ];
    
    let adsHTML = '';
    
    ads.forEach(ad => {
        adsHTML += `
            <tr>
                <td>${ad.title}</td>
                <td>${ad.type}</td>
                <td>${ad.position}</td>
                <td><span class="status ${ad.status}">${ad.status.charAt(0).toUpperCase() + ad.status.slice(1)}</span></td>
                <td class="actions">
                    <button onclick="editAd('${ad.title}')"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteAd('${ad.title}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    
    adsTableBody.innerHTML = adsHTML;
}

// Function to open add job modal
function openAddJobModal() {
    document.getElementById('jobModalTitle').textContent = 'Add New Job';
    document.getElementById('jobForm').reset();
    document.getElementById('jobModal').style.display = 'flex';
}

// Function to edit job
function editJob(jobTitle) {
    document.getElementById('jobModalTitle').textContent = 'Edit Job';
    // In a real application, you would populate the form with existing data
    document.getElementById('jobModal').style.display = 'flex';
}

// Function to delete job
function deleteJob(jobTitle) {
    if (confirm(`Are you sure you want to delete "${jobTitle}"?`)) {
        // In a real application, you would send a delete request to the server
        showNotification(`Job "${jobTitle}" deleted successfully!`);
        loadJobs(); // Reload jobs list
    }
}

// Function to close job modal
function closeJobModal() {
    document.getElementById('jobModal').style.display = 'none';
}

// Function to add date field
function addDateField() {
    const dateFields = document.createElement('div');
    dateFields.className = 'date-fields';
    dateFields.innerHTML = `
        <input type="text" placeholder="Label" name="dateLabel[]">
        <input type="text" placeholder="Date" name="dateValue[]">
        <button type="button" onclick="this.parentElement.remove()" style="background: none; border: none; color: #e74c3c; cursor: pointer;">
            <i class="fas fa-times"></i>
        </button>
    `;
    document.getElementById('importantDates').appendChild(dateFields);
}

// Function to setup form submissions
function setupForms() {
    // Job form submission
    document.getElementById('jobForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real application, you would send the form data to the server
        closeJobModal();
        showNotification('Job saved successfully!');
        loadJobs(); // Reload jobs list
    });
    
    // General settings form submission
    document.getElementById('general-settings-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real application, you would send the form data to the server
        showNotification('Settings saved successfully!');
    });
    
    // SEO settings form submission
    document.getElementById('seo-settings-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real application, you would send the form data to the server
        showNotification('SEO settings saved successfully!');
    });
}

// Function to setup modal close on outside click
function setupModalClose() {
    window.onclick = function(event) {
        const modal = document.getElementById('jobModal');
        if (event.target == modal) {
            closeJobModal();
        }
    }
}

// Function to show notification
function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notificationMessage');
    
    notificationMessage.textContent = message;
    
    if (isError) {
        notification.classList.add('error');
    } else {
        notification.classList.remove('error');
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Placeholder functions for other modals
function openAddResultModal() {
    showNotification('Add Result modal would open here');
}

function editResult(resultTitle) {
    showNotification(`Edit Result: ${resultTitle}`);
}

function deleteResult(resultTitle) {
    if (confirm(`Are you sure you want to delete "${resultTitle}"?`)) {
        showNotification(`Result "${resultTitle}" deleted successfully!`);
        loadResults();
    }
}

function openAddAdmitCardModal() {
    showNotification('Add Admit Card modal would open here');
}

function editAdmitCard(cardTitle) {
    showNotification(`Edit Admit Card: ${cardTitle}`);
}

function deleteAdmitCard(cardTitle) {
    if (confirm(`Are you sure you want to delete "${cardTitle}"?`)) {
        showNotification(`Admit Card "${cardTitle}" deleted successfully!`);
        loadAdmitCards();
    }
}

function openAddBoardResultModal() {
    showNotification('Add Board Result modal would open here');
}

function editBoardResult(resultTitle) {
    showNotification(`Edit Board Result: ${resultTitle}`);
}

function deleteBoardResult(resultTitle) {
    if (confirm(`Are you sure you want to delete "${resultTitle}"?`)) {
        showNotification(`Board Result "${resultTitle}" deleted successfully!`);
        loadBoardResults();
    }
}

function editUser(userEmail) {
    showNotification(`Edit User: ${userEmail}`);
}

function deleteUser(userEmail) {
    if (confirm(`Are you sure you want to delete user "${userEmail}"?`)) {
        showNotification(`User "${userEmail}" deleted successfully!`);
        loadUsers();
    }
}

function openAddAdModal() {
    showNotification('Add Ad modal would open here');
}

function editAd(adTitle) {
    showNotification(`Edit Ad: ${adTitle}`);
}

function deleteAd(adTitle) {
    if (confirm(`Are you sure you want to delete ad "${adTitle}"?`)) {
        showNotification(`Ad "${adTitle}" deleted successfully!`);
        loadAds();
    }
}