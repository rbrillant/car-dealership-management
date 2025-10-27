// Car Dealership Management System
class CarDealershipManager {
    constructor() {
        this.cars = JSON.parse(localStorage.getItem('cars')) || this.getSampleCars();
        this.sales = JSON.parse(localStorage.getItem('sales')) || this.getSampleSales();
        this.repairs = JSON.parse(localStorage.getItem('repairs')) || this.getSampleRepairs();
        this.spareParts = JSON.parse(localStorage.getItem('spareParts')) || this.getSampleSpareParts();
        this.expenses = JSON.parse(localStorage.getItem('expenses')) || this.getSampleExpenses();
        this.activities = JSON.parse(localStorage.getItem('activities')) || [];
        
        this.init();
    }
    
    getSampleCars() {
        return [
            {
                id: 1,
                make: 'Toyota',
                model: 'Land Cruiser',
                year: 2024,
                price: 85000,
                mileage: 1200,
                color: 'White',
                vin: 'JTMHU09JX4K123456',
                status: 'available',
                image: 'images/2024-toyota-land-cruiser-133-6616f43f7f474.avif',
                dateAdded: new Date().toISOString()
            },
            {
                id: 2,
                make: 'Toyota',
                model: 'Tacoma',
                year: 2020,
                price: 35000,
                mileage: 45000,
                color: 'Silver',
                vin: '3TMCZ5AN0LM123456',
                status: 'available',
                image: 'images/2020_toyota_tacoma_angularfront.jpg',
                dateAdded: new Date().toISOString()
            },
            {
                id: 3,
                make: 'Toyota',
                model: 'Land Cruiser Prado',
                year: 2023,
                price: 65000,
                mileage: 8500,
                color: 'Black',
                vin: 'JTMHU09JX4K789012',
                status: 'sold',
                image: 'images/brussels-jan-12-2016-toyota-land-cruiser-prado-on-display-at-the-brussels-HKY2YE.jpg',
                dateAdded: new Date().toISOString()
            },
            {
                id: 4,
                make: 'Toyota',
                model: 'Land Cruiser 70',
                year: 2022,
                price: 75000,
                mileage: 15000,
                color: 'Red',
                vin: 'JTMHU09JX4K345678',
                status: 'repair',
                image: 'images/LC-J70-1st-Gen.jpg',
                dateAdded: new Date().toISOString()
            },
            {
                id: 5,
                make: 'Toyota',
                model: 'Land Cruiser V8',
                year: 2023,
                price: 90000,
                mileage: 5000,
                color: 'Blue',
                vin: 'JTMHU09JX4K901234',
                status: 'available',
                image: 'images/Toyota_Land_Cruiser_V8_rear.jpeg',
                dateAdded: new Date().toISOString()
            }
        ];
    }
    
    getSampleSales() {
        return [
            {
                id: 1,
                carId: 3,
                carInfo: '2023 Toyota Land Cruiser Prado',
                customerName: 'John Smith',
                salePrice: 65000,
                saleDate: '2024-01-15',
                dateCreated: new Date('2024-01-15').toISOString()
            },
            {
                id: 2,
                carId: 1,
                carInfo: '2024 Toyota Land Cruiser',
                customerName: 'Sarah Johnson',
                salePrice: 85000,
                saleDate: '2024-02-10',
                dateCreated: new Date('2024-02-10').toISOString()
            }
        ];
    }
    
    getSampleRepairs() {
        return [
            {
                id: 1,
                carId: 4,
                carInfo: '2022 Toyota Land Cruiser 70',
                description: 'Engine oil change and brake pad replacement',
                cost: 450,
                repairDate: '2024-01-20',
                status: 'completed',
                dateCreated: new Date('2024-01-20').toISOString()
            },
            {
                id: 2,
                carId: 4,
                carInfo: '2022 Toyota Land Cruiser 70',
                description: 'Transmission repair and clutch replacement',
                cost: 1200,
                repairDate: '2024-02-05',
                status: 'in-progress',
                dateCreated: new Date('2024-02-05').toISOString()
            }
        ];
    }
    
    getSampleExpenses() {
        return [
            {
                id: 1,
                type: 'purchase',
                description: '2024 Toyota Land Cruiser purchase',
                amount: 75000,
                date: '2024-01-01',
                dateCreated: new Date('2024-01-01').toISOString()
            },
            {
                id: 2,
                type: 'purchase',
                description: '2020 Toyota Tacoma purchase',
                amount: 28000,
                date: '2024-01-05',
                dateCreated: new Date('2024-01-05').toISOString()
            },
            {
                id: 3,
                type: 'maintenance',
                description: 'Dealership maintenance and cleaning supplies',
                amount: 500,
                date: '2024-01-10',
                dateCreated: new Date('2024-01-10').toISOString()
            }
        ];
    }
    
    getSampleSpareParts() {
        return [
            {
                id: 1,
                name: 'Engine Oil Filter',
                partNumber: 'TOY-EOF-001',
                category: 'engine',
                price: 25.99,
                quantity: 15,
                minStock: 5,
                description: 'High-quality engine oil filter for Toyota Land Cruiser models 2020-2024',
                compatible: 'Toyota Land Cruiser 2020-2024',
                image: 'images/p-parts.png',
                dateAdded: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Brake Pad Set',
                partNumber: 'TOY-BPS-002',
                category: 'brake',
                price: 89.99,
                quantity: 8,
                minStock: 3,
                description: 'Front brake pad set for Toyota Tacoma 2020-2024',
                compatible: 'Toyota Tacoma 2020-2024',
                image: 'images/p-parts.png',
                dateAdded: new Date().toISOString()
            },
            {
                id: 3,
                name: 'Shock Absorber',
                partNumber: 'TOY-SA-003',
                category: 'suspension',
                price: 145.50,
                quantity: 4,
                minStock: 2,
                description: 'Heavy-duty shock absorber for Toyota Land Cruiser Prado',
                compatible: 'Toyota Land Cruiser Prado 2018-2024',
                image: 'images/p-parts.png',
                dateAdded: new Date().toISOString()
            },
            {
                id: 4,
                name: 'Alternator',
                partNumber: 'TOY-ALT-004',
                category: 'electrical',
                price: 299.99,
                quantity: 2,
                minStock: 1,
                description: 'High-output alternator for Toyota Land Cruiser V8',
                compatible: 'Toyota Land Cruiser V8 2020-2024',
                image: 'images/p-parts.png',
                dateAdded: new Date().toISOString()
            },
            {
                id: 5,
                name: 'Headlight Assembly',
                partNumber: 'TOY-HA-005',
                category: 'body',
                price: 199.99,
                quantity: 6,
                minStock: 2,
                description: 'LED headlight assembly for Toyota Land Cruiser 300',
                compatible: 'Toyota Land Cruiser 300 2021-2024',
                image: 'images/p-parts.png',
                dateAdded: new Date().toISOString()
            }
        ];
    }
    
    init() {
        this.setupEventListeners();
        this.updateDashboard();
        this.renderCars();
        this.renderSales();
        this.renderRepairs();
        this.renderSpareParts();
        this.updateFinance();
        this.populateCarSelects();
    }
    
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSection(link.getAttribute('href').substring(1));
            });
        });
        
        // Form submissions
        document.getElementById('add-car-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addCar();
        });
        
        document.getElementById('add-sale-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addSale();
        });
        
        document.getElementById('add-repair-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRepair();
        });
        
        document.getElementById('add-expense-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addExpense();
        });
        
        document.getElementById('add-spare-part-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addSparePart();
        });
        
        // Filters and search
        document.getElementById('status-filter').addEventListener('change', () => {
            this.filterCars();
        });
        
        document.getElementById('search-cars').addEventListener('input', () => {
            this.searchCars();
        });
        
        document.getElementById('category-filter').addEventListener('change', () => {
            this.filterSpareParts();
        });
        
        document.getElementById('search-parts').addEventListener('input', () => {
            this.searchSpareParts();
        });
    }
    
    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Show selected section
        document.getElementById(sectionId).classList.add('active');
        
        // Add active class to clicked nav link
        document.querySelector(`[href="#${sectionId}"]`).classList.add('active');
        
        // Update data when switching sections
        if (sectionId === 'cars') {
            this.renderCars();
        } else if (sectionId === 'sales') {
            this.renderSales();
        } else if (sectionId === 'repairs') {
            this.renderRepairs();
        } else if (sectionId === 'spare-parts') {
            this.renderSpareParts();
        } else if (sectionId === 'finance') {
            this.updateFinance();
        }
    }
    
    addCar() {
        const car = {
            id: Date.now(),
            make: document.getElementById('car-make').value,
            model: document.getElementById('car-model').value,
            year: parseInt(document.getElementById('car-year').value),
            price: parseFloat(document.getElementById('car-price').value),
            mileage: parseInt(document.getElementById('car-mileage').value),
            color: document.getElementById('car-color').value,
            vin: document.getElementById('car-vin').value,
            status: document.getElementById('car-status').value,
            image: document.getElementById('car-image').value || 'images/Toyota-1024x650.jpg',
            dateAdded: new Date().toISOString()
        };
        
        this.cars.push(car);
        this.saveData();
        this.addActivity('car', `Added new car: ${car.year} ${car.make} ${car.model}`);
        this.closeModal('add-car-modal');
        this.updateDashboard();
        this.renderCars();
        this.populateCarSelects();
        this.resetForm('add-car-form');
    }
    
    addSale() {
        const carId = parseInt(document.getElementById('sale-car').value);
        const car = this.cars.find(c => c.id === carId);
        
        if (!car) {
            alert('Please select a car');
            return;
        }
        
        const sale = {
            id: Date.now(),
            carId: carId,
            carInfo: `${car.year} ${car.make} ${car.model}`,
            customerName: document.getElementById('customer-name').value,
            salePrice: parseFloat(document.getElementById('sale-price').value),
            saleDate: document.getElementById('sale-date').value,
            dateCreated: new Date().toISOString()
        };
        
        this.sales.push(sale);
        
        // Update car status to sold
        car.status = 'sold';
        
        this.saveData();
        this.addActivity('sale', `Sold ${sale.carInfo} to ${sale.customerName} for $${sale.salePrice.toLocaleString()}`);
        this.closeModal('add-sale-modal');
        this.updateDashboard();
        this.renderCars();
        this.renderSales();
        this.updateFinance();
        this.resetForm('add-sale-form');
    }
    
    addRepair() {
        const carId = parseInt(document.getElementById('repair-car').value);
        const car = this.cars.find(c => c.id === carId);
        
        if (!car) {
            alert('Please select a car');
            return;
        }
        
        const repair = {
            id: Date.now(),
            carId: carId,
            carInfo: `${car.year} ${car.make} ${car.model}`,
            description: document.getElementById('repair-description').value,
            cost: parseFloat(document.getElementById('repair-cost').value),
            repairDate: document.getElementById('repair-date').value,
            status: document.getElementById('repair-status').value,
            dateCreated: new Date().toISOString()
        };
        
        this.repairs.push(repair);
        
        // Update car status if needed
        if (repair.status !== 'completed') {
            car.status = 'repair';
        }
        
        this.saveData();
        this.addActivity('repair', `Added repair for ${repair.carInfo}: ${repair.description}`);
        this.closeModal('add-repair-modal');
        this.updateDashboard();
        this.renderCars();
        this.renderRepairs();
        this.updateFinance();
        this.resetForm('add-repair-form');
    }
    
    addExpense() {
        const expense = {
            id: Date.now(),
            type: document.getElementById('expense-type').value,
            description: document.getElementById('expense-description').value,
            amount: parseFloat(document.getElementById('expense-amount').value),
            date: document.getElementById('expense-date').value,
            dateCreated: new Date().toISOString()
        };
        
        this.expenses.push(expense);
        this.saveData();
        this.addActivity('expense', `Added ${expense.type} expense: ${expense.description} - $${expense.amount.toLocaleString()}`);
        this.closeModal('add-expense-modal');
        this.updateDashboard();
        this.updateFinance();
        this.resetForm('add-expense-form');
    }
    
    addSparePart() {
        const sparePart = {
            id: Date.now(),
            name: document.getElementById('part-name').value,
            partNumber: document.getElementById('part-number').value,
            category: document.getElementById('part-category').value,
            price: parseFloat(document.getElementById('part-price').value),
            quantity: parseInt(document.getElementById('part-quantity').value),
            minStock: parseInt(document.getElementById('part-min-stock').value),
            description: document.getElementById('part-description').value,
            compatible: document.getElementById('part-compatible').value,
            image: 'images/p-parts.png',
            dateAdded: new Date().toISOString()
        };
        
        this.spareParts.push(sparePart);
        this.saveData();
        this.addActivity('spare-part', `Added spare part: ${sparePart.name} (${sparePart.partNumber})`);
        this.closeModal('add-spare-part-modal');
        this.updateDashboard();
        this.renderSpareParts();
        this.resetForm('add-spare-part-form');
    }
    
    addActivity(type, message) {
        const activity = {
            id: Date.now(),
            type: type,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        this.activities.unshift(activity);
        
        // Keep only last 50 activities
        if (this.activities.length > 50) {
            this.activities = this.activities.slice(0, 50);
        }
        
        this.saveData();
        this.renderActivities();
    }
    
    updateDashboard() {
        const totalCars = this.cars.length;
        const carsSold = this.cars.filter(car => car.status === 'sold').length;
        const carsNeedingRepair = this.cars.filter(car => car.status === 'repair').length;
        const totalIncome = this.sales.reduce((sum, sale) => sum + sale.salePrice, 0);
        
        document.getElementById('total-cars').textContent = totalCars;
        document.getElementById('cars-sold').textContent = carsSold;
        document.getElementById('total-income').textContent = `$${totalIncome.toLocaleString()}`;
        document.getElementById('cars-needing-repair').textContent = carsNeedingRepair;
        
        this.renderActivities();
    }
    
    renderActivities() {
        const activityList = document.getElementById('activity-list');
        
        if (this.activities.length === 0) {
            activityList.innerHTML = '<p class="no-activity">No recent activity</p>';
            return;
        }
        
        activityList.innerHTML = this.activities.slice(0, 10).map(activity => `
            <div class="activity-item">
                <div class="activity-icon ${activity.type}">
                    <i class="fas fa-${this.getActivityIcon(activity.type)}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.message}</h4>
                    <p>${new Date(activity.timestamp).toLocaleString()}</p>
                </div>
            </div>
        `).join('');
    }
    
    getActivityIcon(type) {
        const icons = {
            'car': 'car',
            'sale': 'handshake',
            'repair': 'wrench',
            'expense': 'receipt'
        };
        return icons[type] || 'info';
    }
    
    renderCars() {
        const carsGrid = document.getElementById('cars-grid');
        const filteredCars = this.getFilteredCars();
        
        if (filteredCars.length === 0) {
            carsGrid.innerHTML = '<p class="no-activity">No cars found</p>';
            return;
        }
        
        carsGrid.innerHTML = filteredCars.map(car => `
            <div class="car-card">
                <div class="car-image-container">
                    <img src="${car.image || 'images/Toyota-1024x650.jpg'}" alt="${car.year} ${car.make} ${car.model}" class="car-image" onerror="this.src='images/Toyota-1024x650.jpg'">
                    <div class="car-status-overlay ${car.status}">${car.status.toUpperCase()}</div>
                </div>
                <div class="car-header">
                    <div class="car-title">${car.year} ${car.make} ${car.model}</div>
                </div>
                <div class="car-details">
                    <div class="car-detail">
                        <strong>Price:</strong>
                        <span>$${car.price.toLocaleString()}</span>
                    </div>
                    <div class="car-detail">
                        <strong>Mileage:</strong>
                        <span>${car.mileage.toLocaleString()} miles</span>
                    </div>
                    <div class="car-detail">
                        <strong>Color:</strong>
                        <span>${car.color}</span>
                    </div>
                    <div class="car-detail">
                        <strong>VIN:</strong>
                        <span>${car.vin}</span>
                    </div>
                </div>
                <div class="car-actions">
                    ${car.status === 'available' ? `
                        <button class="btn-primary" onclick="dealership.showAddSaleForm(${car.id})">
                            <i class="fas fa-handshake"></i> Sell
                        </button>
                    ` : ''}
                    <button class="btn-secondary" onclick="dealership.showAddRepairForm(${car.id})">
                        <i class="fas fa-wrench"></i> Repair
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    getFilteredCars() {
        const statusFilter = document.getElementById('status-filter').value;
        const searchTerm = document.getElementById('search-cars').value.toLowerCase();
        
        return this.cars.filter(car => {
            const matchesStatus = statusFilter === 'all' || car.status === statusFilter;
            const matchesSearch = !searchTerm || 
                car.make.toLowerCase().includes(searchTerm) ||
                car.model.toLowerCase().includes(searchTerm) ||
                car.year.toString().includes(searchTerm) ||
                car.color.toLowerCase().includes(searchTerm);
            
            return matchesStatus && matchesSearch;
        });
    }
    
    renderSales() {
        const salesList = document.getElementById('sales-list');
        
        if (this.sales.length === 0) {
            salesList.innerHTML = '<p class="no-activity">No sales recorded</p>';
            return;
        }
        
        salesList.innerHTML = this.sales.slice().reverse().map(sale => `
            <div class="sale-item">
                <div class="sale-info">
                    <h4>${sale.carInfo}</h4>
                    <p>Customer: ${sale.customerName}</p>
                    <p>Date: ${new Date(sale.saleDate).toLocaleDateString()}</p>
                </div>
                <div class="sale-amount">$${sale.salePrice.toLocaleString()}</div>
            </div>
        `).join('');
        
        // Update sales stats
        const monthlySales = this.sales
            .filter(sale => {
                const saleDate = new Date(sale.saleDate);
                const currentMonth = new Date();
                return saleDate.getMonth() === currentMonth.getMonth() && 
                       saleDate.getFullYear() === currentMonth.getFullYear();
            })
            .reduce((sum, sale) => sum + sale.salePrice, 0);
        
        document.getElementById('monthly-sales').textContent = `$${monthlySales.toLocaleString()}`;
        document.getElementById('total-sales-count').textContent = this.sales.length;
    }
    
    renderRepairs() {
        const repairsList = document.getElementById('repairs-list');
        
        if (this.repairs.length === 0) {
            repairsList.innerHTML = '<p class="no-activity">No repairs recorded</p>';
            return;
        }
        
        repairsList.innerHTML = this.repairs.slice().reverse().map(repair => `
            <div class="repair-item">
                <div class="repair-info">
                    <h4>${repair.carInfo}</h4>
                    <p>${repair.description}</p>
                    <p>Date: ${new Date(repair.repairDate).toLocaleDateString()}</p>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 10px;">
                    <div class="repair-status ${repair.status}">${repair.status}</div>
                    <div class="repair-cost">$${repair.cost.toLocaleString()}</div>
                </div>
            </div>
        `).join('');
    }
    
    renderSpareParts() {
        const sparePartsGrid = document.getElementById('spare-parts-grid');
        const filteredParts = this.getFilteredSpareParts();
        
        if (filteredParts.length === 0) {
            sparePartsGrid.innerHTML = '<p class="no-activity">No spare parts found</p>';
            return;
        }
        
        sparePartsGrid.innerHTML = filteredParts.map(part => {
            const stockStatus = part.quantity === 0 ? 'out-of-stock' : 
                              part.quantity <= part.minStock ? 'low-stock' : 'in-stock';
            
            return `
                <div class="spare-part-card">
                    <div class="spare-part-image-container">
                        <img src="${part.image}" alt="${part.name}" class="spare-part-image" onerror="this.src='images/p-parts.png'">
                        <div class="spare-part-category ${part.category}">${part.category}</div>
                    </div>
                    <div class="spare-part-header">
                        <div class="spare-part-title">${part.name}</div>
                        <div class="spare-part-number">${part.partNumber}</div>
                    </div>
                    <div class="spare-part-details">
                        <div class="spare-part-detail">
                            <strong>Price:</strong>
                            <span>$${part.price.toFixed(2)}</span>
                        </div>
                        <div class="spare-part-detail">
                            <strong>Stock:</strong>
                            <span class="stock-status ${stockStatus}">${part.quantity} units</span>
                        </div>
                        <div class="spare-part-detail">
                            <strong>Min Stock:</strong>
                            <span>${part.minStock}</span>
                        </div>
                        <div class="spare-part-detail">
                            <strong>Compatible:</strong>
                            <span>${part.compatible}</span>
                        </div>
                    </div>
                    <div class="spare-part-actions">
                        <button class="btn-primary" onclick="dealership.editSparePart(${part.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-secondary" onclick="dealership.updateStock(${part.id})">
                            <i class="fas fa-plus"></i> Update Stock
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        
        this.updateSparePartsStats();
    }
    
    getFilteredSpareParts() {
        const categoryFilter = document.getElementById('category-filter').value;
        const searchTerm = document.getElementById('search-parts').value.toLowerCase();
        
        return this.spareParts.filter(part => {
            const matchesCategory = categoryFilter === 'all' || part.category === categoryFilter;
            const matchesSearch = !searchTerm || 
                part.name.toLowerCase().includes(searchTerm) ||
                part.partNumber.toLowerCase().includes(searchTerm) ||
                part.description.toLowerCase().includes(searchTerm) ||
                part.compatible.toLowerCase().includes(searchTerm);
            
            return matchesCategory && matchesSearch;
        });
    }
    
    updateSparePartsStats() {
        const totalParts = this.spareParts.length;
        const lowStockParts = this.spareParts.filter(part => part.quantity <= part.minStock).length;
        const totalValue = this.spareParts.reduce((sum, part) => sum + (part.price * part.quantity), 0);
        
        document.getElementById('total-parts').textContent = totalParts;
        document.getElementById('low-stock-parts').textContent = lowStockParts;
        document.getElementById('parts-value').textContent = `$${totalValue.toLocaleString()}`;
    }
    
    updateFinance() {
        const salesIncome = this.sales.reduce((sum, sale) => sum + sale.salePrice, 0);
        const repairExpenses = this.repairs.reduce((sum, repair) => sum + repair.cost, 0);
        const purchaseExpenses = this.expenses
            .filter(expense => expense.type === 'purchase')
            .reduce((sum, expense) => sum + expense.amount, 0);
        const otherExpenses = this.expenses
            .filter(expense => expense.type !== 'purchase')
            .reduce((sum, expense) => sum + expense.amount, 0);
        
        const totalIncome = salesIncome;
        const totalExpenses = repairExpenses + purchaseExpenses + otherExpenses;
        const netProfit = totalIncome - totalExpenses;
        
        document.getElementById('sales-income').textContent = `$${salesIncome.toLocaleString()}`;
        document.getElementById('other-income').textContent = '$0';
        document.getElementById('total-income-finance').textContent = `$${totalIncome.toLocaleString()}`;
        document.getElementById('purchase-expenses').textContent = `$${purchaseExpenses.toLocaleString()}`;
        document.getElementById('repair-expenses').textContent = `$${repairExpenses.toLocaleString()}`;
        document.getElementById('other-expenses').textContent = `$${otherExpenses.toLocaleString()}`;
        document.getElementById('total-expenses').textContent = `$${totalExpenses.toLocaleString()}`;
        document.getElementById('net-profit').textContent = `$${netProfit.toLocaleString()}`;
    }
    
    populateCarSelects() {
        const saleCarSelect = document.getElementById('sale-car');
        const repairCarSelect = document.getElementById('repair-car');
        
        const availableCars = this.cars.filter(car => car.status === 'available');
        
        saleCarSelect.innerHTML = '<option value="">Choose a car...</option>' +
            availableCars.map(car => 
                `<option value="${car.id}">${car.year} ${car.make} ${car.model} - $${car.price.toLocaleString()}</option>`
            ).join('');
        
        repairCarSelect.innerHTML = '<option value="">Choose a car...</option>' +
            this.cars.map(car => 
                `<option value="${car.id}">${car.year} ${car.make} ${car.model} - ${car.status}</option>`
            ).join('');
    }
    
    saveData() {
        localStorage.setItem('cars', JSON.stringify(this.cars));
        localStorage.setItem('sales', JSON.stringify(this.sales));
        localStorage.setItem('repairs', JSON.stringify(this.repairs));
        localStorage.setItem('spareParts', JSON.stringify(this.spareParts));
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
        localStorage.setItem('activities', JSON.stringify(this.activities));
    }
    
    resetForm(formId) {
        document.getElementById(formId).reset();
    }
    
    closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }
    
    showAddCarForm() {
        document.getElementById('add-car-modal').style.display = 'block';
    }
    
    showAddSaleForm(carId = null) {
        this.populateCarSelects();
        if (carId) {
            document.getElementById('sale-car').value = carId;
        }
        document.getElementById('add-sale-modal').style.display = 'block';
    }
    
    showAddRepairForm(carId = null) {
        this.populateCarSelects();
        if (carId) {
            document.getElementById('repair-car').value = carId;
        }
        document.getElementById('add-repair-modal').style.display = 'block';
    }
    
    showAddExpenseForm() {
        document.getElementById('add-expense-modal').style.display = 'block';
    }
    
    showAddSparePartForm() {
        document.getElementById('add-spare-part-modal').style.display = 'block';
    }
    
    editSparePart(partId) {
        const part = this.spareParts.find(p => p.id === partId);
        if (part) {
            // Fill form with existing data
            document.getElementById('part-name').value = part.name;
            document.getElementById('part-number').value = part.partNumber;
            document.getElementById('part-category').value = part.category;
            document.getElementById('part-price').value = part.price;
            document.getElementById('part-quantity').value = part.quantity;
            document.getElementById('part-min-stock').value = part.minStock;
            document.getElementById('part-description').value = part.description;
            document.getElementById('part-compatible').value = part.compatible;
            
            // Show modal
            this.showAddSparePartForm();
        }
    }
    
    updateStock(partId) {
        const newQuantity = prompt('Enter new quantity:');
        if (newQuantity !== null && !isNaN(newQuantity)) {
            const part = this.spareParts.find(p => p.id === partId);
            if (part) {
                part.quantity = parseInt(newQuantity);
                this.saveData();
                this.addActivity('spare-part', `Updated stock for ${part.name}: ${newQuantity} units`);
                this.renderSpareParts();
            }
        }
    }
}

// Global functions for HTML onclick events
function showAddCarForm() {
    dealership.showAddCarForm();
}

function showAddSaleForm() {
    dealership.showAddSaleForm();
}

function showAddRepairForm() {
    dealership.showAddRepairForm();
}

function showAddExpenseForm() {
    dealership.showAddExpenseForm();
}

function closeModal(modalId) {
    dealership.closeModal(modalId);
}

function filterCars() {
    dealership.renderCars();
}

function searchCars() {
    dealership.renderCars();
}

function showAddSparePartForm() {
    dealership.showAddSparePartForm();
}

function filterSpareParts() {
    dealership.renderSpareParts();
}

function searchSpareParts() {
    dealership.renderSpareParts();
}

// Initialize the application
let dealership;

document.addEventListener('DOMContentLoaded', function() {
    dealership = new CarDealershipManager();
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
    
    // Set default date to today for date inputs
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(input => {
        if (!input.value) {
            input.value = today;
        }
    });
});
