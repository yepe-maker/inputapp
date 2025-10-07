// Data storage
let dataList = JSON.parse(localStorage.getItem('dataList')) || [];
let editIndex = -1;

// DOM Elements
const form = document.getElementById('data-form');
const tableBody = document.getElementById('table-body');
const emptyMessage = document.getElementById('empty-message');
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const notification = document.getElementById('notification');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderTable();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    form.addEventListener('submit', handleFormSubmit);
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

// Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const nama = document.getElementById('nama').value.trim();
    const alamat = document.getElementById('alamat').value.trim();
    
    if (nama && alamat) {
        if (editIndex === -1) {
            // Add new data
            dataList.push({ nama, alamat });
            showNotification('Data berhasil ditambahkan!', 'success');
        } else {
            // Update existing data
            dataList[editIndex] = { nama, alamat };
            editIndex = -1;
            showNotification('Data berhasil diubah!', 'success');
        }
        
        saveToLocalStorage();
        renderTable();
        form.reset();
        switchTab('data');
    } else {
        showNotification('Harap isi semua field!', 'error');
    }
}

// Render Table
function renderTable() {
    tableBody.innerHTML = '';
    
    if (dataList.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }
    
    emptyMessage.style.display = 'none';
    
    dataList.forEach((data, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${data.nama}</td>
            <td>${data.alamat}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editData(${index})">Edit</button>
                <button class="btn-delete" onclick="deleteData(${index})">Hapus</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Edit Data
function editData(index) {
    const data = dataList[index];
    document.getElementById('nama').value = data.nama;
    document.getElementById('alamat').value = data.alamat;
    editIndex = index;
    switchTab('input');
    document.getElementById('nama').focus();
}

// Delete Data
function deleteData(index) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        dataList.splice(index, 1);
        saveToLocalStorage();
        renderTable();
        showNotification('Data berhasil dihapus!', 'success');
        
        if (editIndex === index) {
            editIndex = -1;
            form.reset();
        }
    }
}

// Save to Local Storage
function saveToLocalStorage() {
    localStorage.setItem('dataList', JSON.stringify(dataList));
}

// Switch Tab
function switchTab(tabId) {
    tabs.forEach(tab => {
        if (tab.getAttribute('data-tab') === tabId) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    tabContents.forEach(content => {
        if (content.id === `${tabId}-tab`) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });
}

// Show Notification
function showNotification(message, type) {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}