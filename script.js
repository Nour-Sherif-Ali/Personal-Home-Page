// Blog data
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with React Hooks",
        description: "Learn how to use React Hooks to manage state and side effects in your functional components. This comprehensive guide covers useState, useEffect, and custom hooks.",
        category: "tech",
        date: "2025-01-15",
        image: "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 2,
        title: "Exploring the Streets of Tokyo",
        description: "A journey through the vibrant neighborhoods of Tokyo, from the bustling Shibuya crossing to the serene temples of Asakusa. Discover hidden gems and local culture.",
        category: "travel",
        date: "2025-01-12",
        image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 3,
        title: "The Art of Italian Pasta Making",
        description: "Master the traditional techniques of making fresh pasta from scratch. From selecting the right flour to creating perfect al dente texture, this guide has it all.",
        category: "food",
        date: "2025-01-10",
        image: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 4,
        title: "Building Responsive Web Applications",
        description: "Learn the best practices for creating web applications that work seamlessly across all devices. Cover CSS Grid, Flexbox, and modern responsive design patterns.",
        category: "tech",
        date: "2025-01-08",
        image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 5,
        title: "Hiking the Swiss Alps",
        description: "Experience the breathtaking beauty of the Swiss Alps through challenging hiking trails. From the Matterhorn to Jungfraujoch, discover the most scenic routes.",
        category: "travel",
        date: "2025-01-05",
        image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 6,
        title: "Mastering JavaScript ES6+ Features",
        description: "Dive deep into modern JavaScript features including arrow functions, destructuring, async/await, and modules. Improve your code quality and productivity.",
        category: "tech",
        date: "2025-01-03",
        image: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 7,
        title: "Street Food Adventures in Bangkok",
        description: "Explore the incredible street food scene in Bangkok, from spicy som tam to sweet mango sticky rice. A foodie's guide to the best local eats.",
        category: "food",
        date: "2025-01-01",
        image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 8,
        title: "CSS Grid vs Flexbox: When to Use What",
        description: "Understanding the differences between CSS Grid and Flexbox, and when to use each layout method for optimal web design results.",
        category: "tech",
        date: "2024-12-28",
        image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 9,
        title: "Road Trip Through New Zealand",
        description: "An epic road trip adventure through both North and South Islands of New Zealand, featuring stunning landscapes, adventure activities, and local culture.",
        category: "travel",
        date: "2024-12-25",
        image: "https://images.pexels.com/photos/552779/pexels-photo-552779.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 10,
        title: "Homemade Sourdough Bread Guide",
        description: "Learn to create the perfect sourdough starter and bake artisanal bread at home. Tips for achieving the ideal crust and crumb texture.",
        category: "food",
        date: "2024-12-22",
        image: "https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 11,
        title: "Introduction to TypeScript",
        description: "Get started with TypeScript and learn how static typing can improve your JavaScript development experience and catch errors early.",
        category: "tech",
        date: "2024-12-20",
        image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 12,
        title: "Backpacking Through Southeast Asia",
        description: "A complete guide to backpacking through Thailand, Vietnam, Cambodia, and Laos. Budget tips, must-see destinations, and cultural insights.",
        category: "travel",
        date: "2024-12-18",
        image: "https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 13,
        title: "Craft Beer Brewing at Home",
        description: "Start your home brewing journey with this comprehensive guide to making craft beer. From equipment setup to fermentation and bottling.",
        category: "food",
        date: "2024-12-15",
        image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 14,
        title: "Web Performance Optimization",
        description: "Learn techniques to optimize your website's performance, including image optimization, code splitting, lazy loading, and caching strategies.",
        category: "tech",
        date: "2024-12-12",
        image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    },
    {
        id: 15,
        title: "Northern Lights in Iceland",
        description: "Chase the Aurora Borealis in Iceland with this complete guide to the best viewing locations, timing, and photography tips for capturing the northern lights.",
        category: "travel",
        date: "2024-12-10",
        image: "https://images.pexels.com/photos/1933239/pexels-photo-1933239.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
    }
];

// Blog application class
class BlogApp {
    constructor() {
        this.posts = blogPosts;
        this.filteredPosts = [...this.posts];
        this.currentPage = 1;
        this.postsPerPage = 6;
        this.currentCategory = 'all';
        this.searchQuery = '';
        
        this.postsGrid = document.getElementById('postsGrid');
        this.pagination = document.getElementById('pagination');
        this.noResults = document.getElementById('noResults');
        this.searchInput = document.getElementById('searchInput');
        this.clearSearch = document.getElementById('clearSearch');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.renderPosts();
        this.renderPagination();
    }
    
    setupEventListeners() {
        // Category filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCategoryFilter(e));
        });
        
        // Search input
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e));
        this.clearSearch.addEventListener('click', () => this.clearSearchInput());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.searchQuery) {
                this.clearSearchInput();
            }
        });
    }
    
    handleCategoryFilter(e) {
        const category = e.target.dataset.category;
        
        // Update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');
        
        // Update current category and reset page
        this.currentCategory = category;
        this.currentPage = 1;
        
        // Filter and render posts
        this.filterPosts();
        this.renderPosts();
        this.renderPagination();
    }
    
    handleSearch(e) {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.currentPage = 1;
        
        // Show/hide clear button
        this.clearSearch.style.display = this.searchQuery ? 'block' : 'none';
        
        // Filter and render posts
        this.filterPosts();
        this.renderPosts();
        this.renderPagination();
    }
    
    clearSearchInput() {
        this.searchInput.value = '';
        this.searchQuery = '';
        this.clearSearch.style.display = 'none';
        this.currentPage = 1;
        
        this.filterPosts();
        this.renderPosts();
        this.renderPagination();
    }
    
    filterPosts() {
        this.filteredPosts = this.posts.filter(post => {
            // Category filter
            const categoryMatch = this.currentCategory === 'all' || post.category === this.currentCategory;
            
            // Search filter
            const searchMatch = !this.searchQuery || 
                post.title.toLowerCase().includes(this.searchQuery) ||
                post.description.toLowerCase().includes(this.searchQuery);
            
            return categoryMatch && searchMatch;
        });
    }
    
    renderPosts() {
        // Add filtering class for smooth transition
        this.postsGrid.classList.add('filtering');
        
        setTimeout(() => {
            // Calculate pagination
            const startIndex = (this.currentPage - 1) * this.postsPerPage;
            const endIndex = startIndex + this.postsPerPage;
            const postsToShow = this.filteredPosts.slice(startIndex, endIndex);
            
            // Clear current posts
            this.postsGrid.innerHTML = '';
            
            // Show no results message if needed
            if (this.filteredPosts.length === 0) {
                this.noResults.style.display = 'block';
                this.postsGrid.classList.remove('filtering');
                return;
            } else {
                this.noResults.style.display = 'none';
            }
            
            // Render posts
            postsToShow.forEach((post, index) => {
                const postCard = this.createPostCard(post);
                postCard.style.animationDelay = `${index * 0.1}s`;
                this.postsGrid.appendChild(postCard);
            });
            
            this.postsGrid.classList.remove('filtering');
        }, 150);
    }
    
    createPostCard(post) {
        const card = document.createElement('article');
        card.className = 'post-card';
        card.setAttribute('role', 'article');
        card.setAttribute('tabindex', '0');
        
        const formattedDate = this.formatDate(post.date);
        
        card.innerHTML = `
            <img src="${post.image}" alt="${post.title}" class="post-image" loading="lazy">
            <div class="post-content">
                <div class="post-meta">
                    <span class="post-category ${post.category}">${this.capitalizeFirst(post.category)}</span>
                    <time class="post-date" datetime="${post.date}">${formattedDate}</time>
                </div>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-description">${post.description}</p>
            </div>
        `;
        
        // Add click handler
        card.addEventListener('click', () => this.handlePostClick(post));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.handlePostClick(post);
            }
        });
        
        return card;
    }
    
    handlePostClick(post) {
        // In a real application, this would navigate to the full post
        console.log('Opening post:', post.title);
        alert(`Opening: ${post.title}\n\nIn a real application, this would navigate to the full blog post.`);
    }
    
    renderPagination() {
        const totalPages = Math.ceil(this.filteredPosts.length / this.postsPerPage);
        
        if (totalPages <= 1) {
            this.pagination.innerHTML = '';
            return;
        }
        
        let paginationHTML = '';
        
        // Previous button
        paginationHTML += `
            <button class="pagination-btn" ${this.currentPage === 1 ? 'disabled' : ''} 
                    onclick="blogApp.goToPage(${this.currentPage - 1})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15,18 9,12 15,6"></polyline>
                </svg>
            </button>
        `;
        
        // Page numbers
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(totalPages, this.currentPage + 2);
        
        if (startPage > 1) {
            paginationHTML += `<button class="pagination-btn" onclick="blogApp.goToPage(1)">1</button>`;
            if (startPage > 2) {
                paginationHTML += `<span class="pagination-ellipsis">...</span>`;
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <button class="pagination-btn ${i === this.currentPage ? 'active' : ''}" 
                        onclick="blogApp.goToPage(${i})">${i}</button>
            `;
        }
        
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                paginationHTML += `<span class="pagination-ellipsis">...</span>`;
            }
            paginationHTML += `<button class="pagination-btn" onclick="blogApp.goToPage(${totalPages})">${totalPages}</button>`;
        }
        
        // Next button
        paginationHTML += `
            <button class="pagination-btn" ${this.currentPage === totalPages ? 'disabled' : ''} 
                    onclick="blogApp.goToPage(${this.currentPage + 1})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
            </button>
        `;
        
        // Page info
        const startItem = (this.currentPage - 1) * this.postsPerPage + 1;
        const endItem = Math.min(this.currentPage * this.postsPerPage, this.filteredPosts.length);
        
        paginationHTML += `
            <div class="pagination-info">
                Showing ${startItem}-${endItem} of ${this.filteredPosts.length} posts
            </div>
        `;
        
        this.pagination.innerHTML = paginationHTML;
    }
    
    goToPage(page) {
        const totalPages = Math.ceil(this.filteredPosts.length / this.postsPerPage);
        
        if (page < 1 || page > totalPages || page === this.currentPage) {
            return;
        }
        
        this.currentPage = page;
        this.renderPosts();
        this.renderPagination();
        
        // Scroll to top of posts
        this.postsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Initialize the blog application
let blogApp;

document.addEventListener('DOMContentLoaded', () => {
    blogApp = new BlogApp();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading state for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        
        img.addEventListener('error', () => {
            img.src = 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop';
        });
    });
});

// Keyboard navigation improvements
document.addEventListener('keydown', (e) => {
    // Navigate pagination with arrow keys
    if (e.target.classList.contains('pagination-btn')) {
        if (e.key === 'ArrowLeft') {
            const prevBtn = e.target.previousElementSibling;
            if (prevBtn && prevBtn.classList.contains('pagination-btn')) {
                prevBtn.focus();
            }
        } else if (e.key === 'ArrowRight') {
            const nextBtn = e.target.nextElementSibling;
            if (nextBtn && nextBtn.classList.contains('pagination-btn')) {
                nextBtn.focus();
            }
        }
    }
    
    // Navigate filter buttons with arrow keys
    if (e.target.classList.contains('filter-btn')) {
        const buttons = Array.from(document.querySelectorAll('.filter-btn'));
        const currentIndex = buttons.indexOf(e.target);
        
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            buttons[currentIndex - 1].focus();
        } else if (e.key === 'ArrowRight' && currentIndex < buttons.length - 1) {
            buttons[currentIndex + 1].focus();
        }
    }
});

// Performance optimization: Debounce search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to search if needed for large datasets
// const debouncedSearch = debounce((e) => blogApp.handleSearch(e), 300);