// app.js - AquaTrade Pro Advanced Trading Platform

// Configuration
const CONFIG = {
    updateInterval: 30000, // 30 seconds
    newsUpdateInterval: 300000, // 5 minutes
    initialPortfolioValue: 24582
};

// State
let portfolioValue = CONFIG.initialPortfolioValue;
let portfolioChange = 2.4; // percentage

// DOM Elements
const elements = {
    tickerContainer: document.getElementById('tickerContainer'),
    uploadArea: document.getElementById('uploadArea'),
    fileInput: document.getElementById('fileInput'),
    analyzeBtn: document.getElementById('analyzeBtn'),
    watchlistContainer: document.getElementById('watchlistContainer'),
    newsContainer: document.getElementById('newsContainer'),
    portfolioValue: document.getElementById('portfolioValue'),
    portfolioChange: document.getElementById('portfolioChange'),
    dailyPL: document.getElementById('dailyPL'),
    sentimentValue: document.getElementById('sentimentValue'),
    riskValue: document.getElementById('riskValue'),
    confidenceValue: document.getElementById('confidenceValue'),
    timeframeValue: document.getElementById('timeframeValue')
};

// Initialize the application
function init() {
    createWaterDrops();
    initEventListeners();
    initTicker();
    initWatchlist();
    initNews();
    updatePortfolio();
    startDataUpdates();
}

// Create animated water drops
function createWaterDrops() {
    const container = document.getElementById('waterBackground');
    const dropCount = window.innerWidth < 768 ? 15 : 30;
    
    for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('div');
        drop.className = 'water-drop';
        drop.style.width = `${Math.random() * 60 + 20}px`;
        drop.style.height = drop.style.width;
        drop.style.left = `${Math.random() * 100}%`;
        drop.style.animationDelay = `${Math.random() * 8}s`;
        container.appendChild(drop);
    }
}

// Initialize event listeners
function initEventListeners() {
    // File upload
    elements.uploadArea.addEventListener('click', () => elements.fileInput.click());
    elements.fileInput.addEventListener('change', handleFileUpload);
    
    // Analyze button
    elements.analyzeBtn.addEventListener('click', analyzeChart);
    
    // Timeframe buttons
    document.querySelectorAll('.timeframe-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.timeframe-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Follow buttons
    document.querySelectorAll('.follow-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.textContent === 'Follow') {
                this.textContent = 'Following';
                this.classList.remove('btn-outline');
                this.classList.add('btn-primary');
            } else {
                this.textContent = 'Follow';
                this.classList.remove('btn-primary');
                this.classList.add('btn-outline');
            }
        });
    });
    
    // Mobile nav items
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.mobile-nav-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Drag and drop for file upload
    elements.uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        elements.uploadArea.style.background = 'rgba(0, 180, 216, 0.2)';
        elements.uploadArea.style.borderColor = 'var(--accent)';
    });
    
    elements.uploadArea.addEventListener('dragleave', () => {
        elements.uploadArea.style.background = 'rgba(0, 180, 216, 0.05)';
        elements.uploadArea.style.borderColor = 'var(--primary)';
    });
    
    elements.uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            elements.fileInput.files = e.dataTransfer.files;
            handleFileUpload();
        }
    });
}

// Handle file upload
function handleFileUpload() {
    const file = elements.fileInput.files[0];
    if (file) {
        elements.uploadArea.innerHTML = `
            <div class="upload-icon">
                <i class="fas fa-check-circle" style="color: #4caf50;"></i>
            </div>
            <h3>Chart Uploaded Successfully!</h3>
            <p>${file.name}</p>
            <p style="margin-top: 10px; font-size: 14px;">Ready for AI analysis</p>
        `;
        elements.uploadArea.style.background = 'rgba(76, 175, 80, 0.1)';
        elements.uploadArea.style.borderColor = '#4caf50';
    }
}

// Initialize ticker with real data
function initTicker() {
    const symbols = [
        { symbol: 'AAPL', name: 'Apple Inc.', price: 182.63, change: 1.2 },
        { symbol: 'MSFT', name: 'Microsoft', price: 332.42, change: 2.1 },
        { symbol: 'GOOGL', name: 'Alphabet', price: 142.18, change: 0.8 },
        { symbol: 'AMZN', name: 'Amazon', price: 154.67, change: -0.5 },
        { symbol: 'TSLA', name: 'Tesla', price: 245.18, change: -0.8 },
        { symbol: 'META', name: 'Meta', price: 347.71, change: 1.7 },
        { symbol: 'NVDA', name: 'NVIDIA', price: 477.76, change: 3.2 },
        { symbol: 'BTC', name: 'Bitcoin', price: 43256, change: 3.7 },
        { symbol: 'ETH', name: 'Ethereum', price: 2314, change: 2.4 },
        { symbol: 'SPY', name: 'S&P 500', price: 476.25, change: 0.9 }
    ];

    // Create multiple copies for seamless scrolling
    for (let i = 0; i < 3; i++) {
        symbols.forEach(stock => {
            const item = document.createElement('div');
            item.className = 'ticker-item';
            
            const changeClass = stock.change >= 0 ? 'positive' : 'negative';
            const changeSign = stock.change >= 0 ? '+' : '';
            
            item.innerHTML = `
                <span class="ticker-symbol">${stock.symbol}</span>
                <span class="ticker-price">${typeof stock.price === 'number' ? '$' + stock.price.toFixed(2) : stock.price}</span>
                <span class="ticker-change ${changeClass}">${changeSign}${stock.change}%</span>
            `;
            
            elements.tickerContainer.appendChild(item);
        });
    }
}

// Initialize watchlist
function initWatchlist() {
    const watchlistData = [
        { symbol: 'AAPL', name: 'Apple Inc.', price: 182.63, change: 1.2 },
        { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.18, change: -0.8 },
        { symbol: 'MSFT', name: 'Microsoft', price: 332.42, change: 2.1 },
        { symbol: 'BTC', name: 'Bitcoin', price: 43256, change: 3.7 }
    ];

    watchlistData.forEach(stock => {
        const item = document.createElement('div');
        item.className = 'watchlist-item';
        
        const changeClass = stock.change >= 0 ? 'positive' : 'negative';
        const changeSign = stock.change >= 0 ? '+' : '';
        
        item.innerHTML = `
            <div class="stock-info">
                <div class="stock-symbol">${stock.symbol}</div>
                <div class="stock-name">${stock.name}</div>
            </div>
            <div class="stock-price">
                <div class="price">$${typeof stock.price === 'number' ? stock.price.toFixed(2) : stock.price}</div>
                <div class="change ${changeClass}">${changeSign}${stock.change}%</div>
            </div>
        `;
        
        elements.watchlistContainer.appendChild(item);
    });
}

// Initialize news feed
function initNews() {
    const newsData = [
        {
            title: 'Fed Holds Rates Steady, Hints at Future Cuts',
            content: 'The Federal Reserve maintained interest rates but signaled potential cuts in 2024.',
            time: '2 hours ago'
        },
        {
            title: 'Tech Stocks Rally on AI Optimism',
            content: 'Major tech companies surge as AI investments show promising returns.',
            time: '4 hours ago'
        },
        {
            title: 'Oil Prices Volatile Amid Middle East Tensions',
            content: 'Crude oil fluctuates as geopolitical concerns impact global supply.',
            time: '6 hours ago'
        }
    ];

    newsData.forEach(news => {
        const item = document.createElement('div');
        item.className = 'news-item';
        
        item.innerHTML = `
            <div class="news-icon">
                <i class="fas fa-newspaper" style="color: var(--primary);"></i>
            </div>
            <div class="news-content">
                <h4>${news.title}</h4>
                <p>${news.content}</p>
                <div class="news-time">${news.time}</div>
            </div>
        `;
        
        elements.newsContainer.appendChild(item);
    });
}

// Update portfolio with real-time data
function updatePortfolio() {
    // Simulate portfolio fluctuations
    const fluctuation = (Math.random() * 0.02) - 0.01; // -1% to +1%
    portfolioValue = CONFIG.initialPortfolioValue * (1 + fluctuation);
    portfolioChange = (fluctuation * 100).toFixed(2);
    
    const dailyPL = portfolioValue - CONFIG.initialPortfolioValue;
    const dailyPLPercent = (dailyPL / CONFIG.initialPortfolioValue * 100).toFixed(2);
    
    elements.portfolioValue.textContent = `$${portfolioValue.toFixed(0)}`;
    elements.portfolioChange.textContent = `${portfolioChange >= 0 ? '+' : ''}${portfolioChange}%`;
    elements.portfolioChange.className = `stat-change ${portfolioChange >= 0 ? 'positive' : 'negative'}`;
    
    elements.dailyPL.textContent = `${dailyPL >= 0 ? '+' : ''}$${Math.abs(dailyPL).toFixed(0)}`;
}

// Analyze chart with AI simulation
function analyzeChart() {
    const file = elements.fileInput.files[0];
    
    if (!file) {
        alert('Please upload a chart image first!');
        return;
    }
    
    // Show loading state
    elements.sentimentValue.textContent = 'Analyzing...';
    elements.riskValue.textContent = 'Analyzing...';
    elements.confidenceValue.textContent = 'Analyzing...';
    elements.timeframeValue.textContent = 'Analyzing...';
    
    // Simulate AI analysis delay
    setTimeout(() => {
        const patterns = [
            { name: 'Bull Flag', confidence: 87, risk: 'Medium', timeframe: '1H-4H', sentiment: 72 },
            { name: 'Support & Resistance', confidence: 92, risk: 'Low', timeframe: '4H-1D', sentiment: 68 },
            { name: 'Head & Shoulders', confidence: 78, risk: 'High', timeframe: '1D', sentiment: 45 },
            { name: 'Double Bottom', confidence: 85, risk: 'Medium', timeframe: '1H-4H', sentiment: 75 },
            { name: 'Ascending Triangle', confidence: 89, risk: 'Low', timeframe: '4H-1D', sentiment: 80 }
        ];
        
        const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
        
        elements.sentimentValue.textContent = `${randomPattern.sentiment}% Bullish`;
        elements.riskValue.textContent = randomPattern.risk;
        elements.confidenceValue.textContent = `${randomPattern.confidence}%`;
        elements.timeframeValue.textContent = randomPattern.timeframe;
    }, 3000);
}

// Start real-time data updates
function startDataUpdates() {
    // Update portfolio every 30 seconds
    setInterval(updatePortfolio, CONFIG.updateInterval);
    
    // Simulate live price updates every 30 seconds
    setInterval(updateLivePrices, CONFIG.updateInterval);
}

// Simulate live price updates
function updateLivePrices() {
    // This would be replaced with real API calls
    const watchlistItems = document.querySelectorAll('.watchlist-item');
    
    watchlistItems.forEach(item => {
        const priceElement = item.querySelector('.price');
        const changeElement = item.querySelector('.change');
        
        if (priceElement && changeElement) {
            const currentPrice = parseFloat(priceElement.textContent.replace('$', ''));
            const fluctuation = (Math.random() * 0.04) - 0.02; // -2% to +2%
            const newPrice = currentPrice * (1 + fluctuation);
            const changePercent = (fluctuation * 100).toFixed(2);
            
            const changeClass = fluctuation >= 0 ? 'positive' : 'negative';
            const changeSign = fluctuation >= 0 ? '+' : '';
            
            priceElement.textContent = `$${newPrice.toFixed(2)}`;
            changeElement.textContent = `${changeSign}${changePercent}%`;
            changeElement.className = `change ${changeClass}`;
        }
    });
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);