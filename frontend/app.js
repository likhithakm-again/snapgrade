// custom exception classes

// Base exception class
class ValidationException extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationException';
    }
}

// Invalid age exception
class InvalidAgeException extends ValidationException {
    constructor(age) {
        super(`Age must be between 10 and 100. Received: ${age}`);
        this.name = 'InvalidAgeException';
    }
}

// Invalid email exception
class InvalidEmailException extends ValidationException {
    constructor(email) {
        super(`Invalid email format: ${email}`);
        this.name = 'InvalidEmailException';
    }
}

// Invalid phone exception
class InvalidPhoneException extends ValidationException {
    constructor(phone) {
        super(`Phone number must be 10 digits. Received: ${phone}`);
        this.name = 'InvalidPhoneException';
    }
}

// Username already exists exception
class UsernameAlreadyTakenException extends ValidationException {
    constructor(username) {
        super(`Username "${username}" is already taken. Please choose another.`);
        this.name = 'UsernameAlreadyTakenException';
    }
}

// Invalid username exception
class InvalidUsernameException extends ValidationException {
    constructor(message) {
        super(message);
        this.name = 'InvalidUsernameException';
    }
}

// Empty field exception
class EmptyFieldException extends ValidationException {
    constructor(fieldName) {
        super(`${fieldName} is required and cannot be empty.`);
        this.name = 'EmptyFieldException';
    }
}

// Invalid password exception
class InvalidPasswordException extends ValidationException {
    constructor(message) {
        super(message);
        this.name = 'InvalidPasswordException';
    }
}

// main application class

// SnapGrade Frontend Application
class SnapGradeApp {
    constructor() {
        this.currentUser = null;
        this.users = new Map();
        this.snippets = new Map();
        this.snippetCounter = 1;
        this.reviewCounter = 1;
        this.isDarkMode = true; // Default theme
        
        try {
            this.loadTheme();
            this.loadFromStorage();
            this.initializeEventListeners();
            this.checkAuthStatus();
        } catch (error) {
            console.error('Error initializing app:', error);
            this.showToast('Error initializing application', 'error');
        }
    }

    // Initialize all event listeners - using proper delegation and safe access
    initializeEventListeners() {
        try {
            // Navigation - Use delegation for dynamic sections
            document.addEventListener('click', (e) => {
                if (e.target.hasAttribute('data-section')) {
                    e.preventDefault();
                    const section = e.target.getAttribute('data-section');
                    this.navigateToSection(section);
                }
            });

            // Auth form tabs
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const tab = e.target.getAttribute('data-tab');
                    if (tab) {
                        this.switchAuthTab(tab);
                    }
                });
            });

            // Login form
            const loginForm = document.getElementById('login-form');
            if (loginForm) {
                loginForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleLogin(e.target);
                });
            }

            // Register form
            const registerForm = document.getElementById('register-form');
            if (registerForm) {
                registerForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleRegister(e.target);
                });
            }

            // Code submission
            const submitForm = document.getElementById('submit-form');
            if (submitForm) {
                submitForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleSubmitCode(e.target);
                });
            }

            // Review form
            const reviewForm = document.getElementById('review-form');
            if (reviewForm) {
                reviewForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleSubmitReview(e.target);
                });
            }

            // Rating sliders - update display values
            ['rating-correctness', 'rating-readability', 'rating-efficiency'].forEach(id => {
                const slider = document.getElementById(id);
                if (slider) {
                    slider.addEventListener('input', (e) => {
                        const valueId = id.replace('rating-', '') + '-value';
                        const valueEl = document.getElementById(valueId);
                        if (valueEl) {
                            valueEl.textContent = e.target.value;
                        }
                    });
                }
            });

            // Modal close buttons
            document.querySelectorAll('.modal-close').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const modal = e.target.closest('.modal');
                    if (modal) {
                        modal.classList.remove('active');
                    }
                });
            });

            // Modal cancel button
            const modalCancel = document.getElementById('modal-cancel');
            if (modalCancel) {
                modalCancel.addEventListener('click', (e) => {
                    e.preventDefault();
                    const reviewModal = document.getElementById('review-modal');
                    if (reviewModal) {
                        reviewModal.classList.remove('active');
                    }
                });
            }

            // Logout button - Attach after auth check
            const logoutBtn = document.getElementById('logout-btn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleLogout();
                });
            }

            // Theme toggle button
            const themeToggle = document.getElementById('theme-toggle');
            if (themeToggle) {
                themeToggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.toggleTheme();
                });
            }

            // Search and filter
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.addEventListener('input', () => {
                    this.filterSnippets();
                });
            }

            const filterTag = document.getElementById('filter-tag');
            if (filterTag) {
                filterTag.addEventListener('change', () => {
                    this.filterSnippets();
                });
            }

            // Close modals on background click
            document.querySelectorAll('.modal').forEach(modal => {
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        modal.classList.remove('active');
                    }
                });
            });
        } catch (error) {
            console.error('Error setting up event listeners:', error);
        }
    }

    // Switch auth tabs
    switchAuthTab(tab) {
        try {
            if (!tab) return;
            
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            document.querySelectorAll('.auth-form').forEach(form => {
                form.classList.remove('active');
            });

            const activeBtn = document.querySelector(`[data-tab="${tab}"]`);
            if (activeBtn) {
                activeBtn.classList.add('active');
            }

            const activeForm = document.getElementById(`${tab}-form`);
            if (activeForm) {
                activeForm.classList.add('active');
            }
        } catch (error) {
            console.error('Error switching auth tab:', error);
        }
    }

    // Validate password requirements
    validatePassword(password) {
        if (!password || password.length === 0) {
            throw new InvalidPasswordException('Password cannot be empty.');
        }
        
        if (password.length < 8) {
            throw new InvalidPasswordException('Password must be at least 8 characters long.');
        }
        
        if (!/[0-9]/.test(password)) {
            throw new InvalidPasswordException('Password must contain at least one number.');
        }
        
        if (!/[A-Z]/.test(password)) {
            throw new InvalidPasswordException('Password must contain at least one capital letter.');
        }
        
        if (!/^[a-zA-Z0-9]+$/.test(password)) {
            throw new InvalidPasswordException('Password can only contain letters and numbers (no special characters).');
        }
        
        return true;
    }

    // Handle login
    handleLogin(form) {
        try {
            const usernameInput = document.getElementById('login-username');
            const passwordInput = document.getElementById('login-password');
            
            if (!usernameInput || !passwordInput) {
                this.showToast('Form element not found', 'error');
                return;
            }

            const username = usernameInput.value.trim().toLowerCase();
            const password = passwordInput.value;

            // Validate compulsory fields
            if (!username) {
                this.showToast('❌ Username is required', 'error');
                return;
            }

            if (!password) {
                this.showToast('❌ Password is required', 'error');
                return;
            }

            const user = this.users.get(username);
            if (!user) {
                this.showToast('User not found. Please register first.', 'error');
                return;
            }

            // Verify password
            if (user.password !== password) {
                this.showToast('Incorrect password. Please try again.', 'error');
                return;
            }

            // Ensure user has reviews array initialized
            if (!user.reviews || !Array.isArray(user.reviews)) {
                user.reviews = [];
            }
            if (!user.submissions || !Array.isArray(user.submissions)) {
                user.submissions = [];
            }
            if (user.notifications === undefined) {
                user.notifications = 0;
            }

            // Set current user to the user object from the map (ensures same reference)
            this.currentUser = user;
            
            // Sync to ensure consistency
            this.syncCurrentUserWithMap();
            
            this.saveToStorage();
            this.showToast(`Welcome back, ${user.displayName}!`, 'success');
            form.reset();
            
            // Redirect to main app
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 800);
        } catch (error) {
            console.error('Error logging in:', error);
            this.showToast('Error during login. Please try again.', 'error');
        }
    }

    // Handle registration
    handleRegister(form) {
        try {
            // Get all form inputs
            const usernameInput = document.getElementById('register-username');
            const passwordInput = document.getElementById('register-password');
            const fullnameInput = document.getElementById('register-fullname');
            const emailInput = document.getElementById('register-email');
            const ageInput = document.getElementById('register-age');
            const phoneInput = document.getElementById('register-phone');
            const stateInput = document.getElementById('register-state');
            const cityInput = document.getElementById('register-city');
            const streamInput = document.getElementById('register-stream');

            // Validate all inputs exist
            if (!usernameInput || !passwordInput || !fullnameInput || !emailInput || !ageInput || !phoneInput || !stateInput || !cityInput || !streamInput) {
                throw new Error('Form elements not found');
            }

            // Extract and trim values
            const username = usernameInput.value.trim().toLowerCase();
            const password = passwordInput.value;
            const fullname = fullnameInput.value.trim();
            const email = emailInput.value.trim().toLowerCase();
            const age = parseInt(ageInput.value, 10);
            const phone = phoneInput.value.trim();
            const state = stateInput.value.trim();
            const city = cityInput.value.trim();
            const stream = streamInput.value.trim();

            // Validate username
            if (!username) {
                throw new EmptyFieldException('Username');
            }
            if (username.length < 3) {
                throw new InvalidUsernameException('Username must be at least 3 characters');
            }
            if (username.length > 20) {
                throw new InvalidUsernameException('Username must be 20 characters or less');
            }
            if (!/^[a-z0-9_]+$/.test(username)) {
                throw new InvalidUsernameException('Username can only contain lowercase letters, numbers, and underscores');
            }
            if (this.users.has(username)) {
                throw new UsernameAlreadyTakenException(username);
            }

            // Validate password
            if (!password) {
                throw new EmptyFieldException('Password');
            }
            this.validatePassword(password);

            // Validate full name
            if (!fullname) {
                throw new EmptyFieldException('Full Name');
            }
            if (fullname.trim().length === 0) {
                throw new ValidationException('Full name cannot contain only spaces');
            }
            if (fullname.length < 3) {
                throw new ValidationException('Full name must be at least 3 characters');
            }
            if (!/^[a-zA-Z\s]+$/.test(fullname)) {
                throw new ValidationException('Full name can only contain letters and spaces');
            }

            // Validate email
            if (!email) {
                throw new EmptyFieldException('Email');
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                throw new InvalidEmailException(email);
            }

            // Validate age
            if (!ageInput.value || ageInput.value.trim() === '') {
                throw new EmptyFieldException('Age');
            }
            if (isNaN(age) || !Number.isInteger(age)) {
                throw new InvalidAgeException('Age must be a whole number');
            }
            if (age < 10) {
                throw new InvalidAgeException(age);
            }
            if (age > 100) {
                throw new InvalidAgeException(age);
            }

            // Validate phone
            if (!phone) {
                throw new EmptyFieldException('Phone Number');
            }
            if (phone.trim() === '') {
                throw new ValidationException('Phone number cannot contain only spaces');
            }
            if (!/^[0-9]+$/.test(phone)) {
                throw new InvalidPhoneException('Phone number must contain only digits');
            }
            if (phone.length !== 10) {
                throw new InvalidPhoneException(phone);
            }

            // Validate state
            if (!state) {
                throw new EmptyFieldException('State');
            }

            // Validate city
            if (!city) {
                throw new EmptyFieldException('City');
            }
            if (city.trim().length === 0) {
                throw new ValidationException('City cannot contain only spaces');
            }

            // Validate stream
            if (!stream) {
                throw new EmptyFieldException('Stream/Course');
            }

            // Create user object with all fields including password
            const user = {
                username,
                password,
                displayName: fullname,
                fullname,
                email,
                age,
                phone,
                state,
                city,
                stream,
                submissions: [],
                reviews: [],
                notifications: 0,
                createdAt: new Date().toISOString()
            };

            // Save user to map
            this.users.set(username, user);
            this.currentUser = user;
            
            // Ensure sync is correct
            this.syncCurrentUserWithMap();
            
            this.saveToStorage();
            this.showToast(`Welcome, ${fullname}! 🎉`, 'success');
            form.reset();
            
            // Redirect to main app
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 800);

        } catch (error) {
            // Handle different exception types
            if (error instanceof InvalidPasswordException) {
                console.error(`Password Exception: ${error.message}`);
                this.showToast(`❌ ${error.message}`, 'error');
            } else if (error instanceof ValidationException) {
                console.error(`Validation Error: ${error.name} - ${error.message}`);
                this.showToast(error.message, 'error');
            } else if (error instanceof InvalidAgeException) {
                console.error(`Age Exception: ${error.message}`);
                this.showToast(`❌ ${error.message}`, 'error');
            } else if (error instanceof InvalidEmailException) {
                console.error(`Email Exception: ${error.message}`);
                this.showToast(`❌ ${error.message}`, 'error');
            } else if (error instanceof InvalidPhoneException) {
                console.error(`Phone Exception: ${error.message}`);
                this.showToast(`❌ ${error.message}`, 'error');
            } else if (error instanceof UsernameAlreadyTakenException) {
                console.error(`Username Exception: ${error.message}`);
                this.showToast(`❌ ${error.message}`, 'error');
            } else {
                console.error('Error registering:', error);
                this.showToast('Error during registration. Please try again.', 'error');
            }
        }
    }

    // Handle code submission
    handleSubmitCode(form) {
        try {
            if (!this.currentUser) {
                this.showToast('Please log in first', 'error');
                return;
            }

            const tagInput = document.getElementById('code-tag');
            const descInput = document.getElementById('code-description');
            const codeInput = document.getElementById('code-editor');

            if (!tagInput || !descInput || !codeInput) {
                this.showToast('Form elements not found', 'error');
                return;
            }

            const tag = tagInput.value.trim();
            const description = descInput.value.trim();
            const code = codeInput.value.trim();

            if (!tag || !description || !code) {
                this.showToast('Please fill in all fields', 'error');
                return;
            }

            if (code.length < 5) {
                this.showToast('Code snippet must be at least 5 characters', 'error');
                return;
            }

            if (description.length > 500) {
                this.showToast('Description is too long (max 500 characters)', 'error');
                return;
            }

            const snippetId = `SNP-${String(this.snippetCounter++).padStart(3, '0')}`;
            const snippet = {
                id: snippetId,
                submittedBy: this.currentUser.username,
                code,
                tag: tag.toLowerCase(),
                description,
                reviews: [],
                createdAt: new Date().toISOString()
            };

            this.snippets.set(snippetId, snippet);
            this.currentUser.submissions.push(snippetId);
            
            // Sync current user back to map before saving
            this.syncCurrentUserWithMap();
            
            this.saveToStorage();

            this.showToast('Code submitted successfully! 🎉', 'success');
            form.reset();
            
            // Update all components in real-time
            this.refreshAllComponents();
            
            // Then navigate to snippets section
            this.navigateToSection('snippets');
        } catch (error) {
            console.error('Error submitting code:', error);
            this.showToast('Error submitting code. Please try again.', 'error');
        }
    }

    // Handle review submission
    handleSubmitReview(form) {
        try {
            if (!this.currentUser) {
                this.showToast('Please log in first', 'error');
                return;
            }

            const correctnessInput = document.getElementById('rating-correctness');
            const readabilityInput = document.getElementById('rating-readability');
            const efficiencyInput = document.getElementById('rating-efficiency');
            const feedbackInput = document.getElementById('review-feedback');

            if (!correctnessInput || !readabilityInput || !efficiencyInput || !feedbackInput) {
                this.showToast('Form elements not found', 'error');
                return;
            }

            const correctness = parseInt(correctnessInput.value);
            const readability = parseInt(readabilityInput.value);
            const efficiency = parseInt(efficiencyInput.value);
            const feedback = feedbackInput.value.trim();

            if (!feedback) {
                this.showToast('Please provide feedback', 'error');
                return;
            }

            if (feedback.length < 10) {
                this.showToast('Feedback must be at least 10 characters', 'error');
                return;
            }

            if (feedback.length > 1000) {
                this.showToast('Feedback is too long (max 1000 characters)', 'error');
                return;
            }

            const reviewingSnippetId = form.getAttribute('data-snippet-id');
            if (!reviewingSnippetId) {
                this.showToast('Error: Snippet ID not found', 'error');
                return;
            }

            const snippet = this.snippets.get(reviewingSnippetId);
            if (!snippet) {
                this.showToast('Snippet not found', 'error');
                return;
            }

            // Check if already reviewed or own snippet
            if (snippet.submittedBy === this.currentUser.username) {
                this.showToast('You cannot review your own snippet', 'error');
                return;
            }

            if (snippet.reviews.some(r => r.reviewer === this.currentUser.username)) {
                this.showToast('You already reviewed this snippet', 'error');
                return;
            }

            const reviewId = `REV-${String(this.reviewCounter++).padStart(3, '0')}`;
            const review = {
                id: reviewId,
                reviewer: this.currentUser.username,
                correctness,
                readability,
                efficiency,
                feedback,
                createdAt: new Date().toISOString()
            };

            snippet.reviews.push(review);
            this.currentUser.reviews.push(reviewingSnippetId);

            // Notify author
            const author = this.users.get(snippet.submittedBy);
            if (author) {
                author.notifications += 1;
            }

            // Sync current user back to map before saving
            this.syncCurrentUserWithMap();
            
            this.saveToStorage();
            this.showToast('Review submitted successfully! 👏', 'success');
            
            const reviewModal = document.getElementById('review-modal');
            if (reviewModal) {
                reviewModal.classList.remove('active');
            }
            
            form.reset();
            
            // Update all components in real-time
            this.refreshAllComponents();
        } catch (error) {
            console.error('Error submitting review:', error);
            this.showToast('Error submitting review. Please try again.', 'error');
        }
    }

    // Navigate to section
    navigateToSection(section) {
        try {
            if (!section) return;

            // Sync user data before navigating to ensure fresh state
            this.syncCurrentUserWithMap();

            // Hide all sections
            document.querySelectorAll('.section').forEach(s => {
                s.classList.remove('visible');
            });

            // Show selected section
            const sectionEl = document.getElementById(`${section}-section`);
            if (sectionEl) {
                sectionEl.classList.add('visible');
            } else {
                console.warn(`Section element not found: ${section}-section`);
                return;
            }

            // Update navigation
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                const linkSection = link.getAttribute('data-section');
                if (linkSection === section) {
                    link.classList.add('active');
                }
            });

            // Load section-specific content
            if (section === 'dashboard') {
                this.loadDashboard();
            } else if (section === 'review') {
                this.loadReviewQueue();
            } else if (section === 'snippets') {
                this.loadSnippets();
            } else if (section === 'leaderboard') {
                this.loadLeaderboard();
            }
        } catch (error) {
            console.error('Error navigating to section:', error);
            this.showToast('Error navigating. Please try again.', 'error');
        }
    }

    // Update navigation bar with user info
    updateNavBar() {
        try {
            const usernameDisplay = document.getElementById('username-display');
            if (usernameDisplay && this.currentUser) {
                usernameDisplay.textContent = this.currentUser.fullname || this.currentUser.username;
            }
        } catch (error) {
            console.error('Error updating navbar:', error);
        }
    }

    // Hide auth section
    hideAuthSection() {
        try {
            const authSection = document.getElementById('auth-section');
            if (authSection) {
                authSection.classList.remove('visible');
            }
        } catch (error) {
            console.error('Error hiding auth section:', error);
        }
    }

    // Show auth section
    showAuthSection() {
        try {
            const authSection = document.getElementById('auth-section');
            if (authSection) {
                authSection.classList.add('visible');
            }
        } catch (error) {
            console.error('Error showing auth section:', error);
        }
    }

    // Check auth status
    checkAuthStatus() {
        try {
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            
            if (this.currentUser) {
                // Ensure currentUser is synced with the users map
                this.syncCurrentUserWithMap();
                
                // User is logged in
                if (currentPage === 'login.html') {
                    // Redirect to main app
                    window.location.href = 'index.html';
                } else if (document.getElementById('navbar')) {
                    // Update navbar with user info
                    this.updateNavBar();
                    this.navigateToSection('dashboard');
                }
            } else {
                // User is not logged in
                if (currentPage !== 'login.html') {
                    // Redirect to login page
                    window.location.href = 'login.html';
                }
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
            this.showToast('Error checking authentication', 'error');
        }
    }

    // Handle logout
    handleLogout() {
        try {
            if (!confirm('Are you sure you want to logout?')) {
                return;
            }

            // Sync current user one final time before clearing
            if (this.currentUser) {
                this.syncCurrentUserWithMap();
            }
            
            this.currentUser = null;
            this.saveToStorage();
            this.showToast('You have been logged out. See you soon! 👋', 'success');
            
            // Redirect to login page
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 800);
        } catch (error) {
            console.error('Error logging out:', error);
            this.showToast('Error during logout. Please refresh the page.', 'error');
        }
    }

    // Refresh current section
    refreshCurrentSection() {
        try {
            // Sync user data before refreshing to ensure fresh state
            this.syncCurrentUserWithMap();
            
            const activeSection = document.querySelector('.section.visible');
            if (activeSection) {
                if (activeSection.id === 'dashboard-section') {
                    this.loadDashboard();
                } else if (activeSection.id === 'review-section') {
                    this.loadReviewQueue();
                } else if (activeSection.id === 'snippets-section') {
                    this.filterSnippets();
                }
            }
        } catch (error) {
            console.error('Error refreshing current section:', error);
        }
    }

    // Update dashboard stats in real-time without full reload
    updateDashboardStatsOnly() {
        try {
            // Sync currentUser with map before reading to get latest data
            this.syncCurrentUserWithMap();
            
            if (!this.currentUser) return;

            // Ensure arrays exist
            if (!this.currentUser.reviews || !Array.isArray(this.currentUser.reviews)) {
                this.currentUser.reviews = [];
            }
            if (!this.currentUser.submissions || !Array.isArray(this.currentUser.submissions)) {
                this.currentUser.submissions = [];
            }

            // Update submissions count
            const submissionsEl = document.getElementById('stat-submissions');
            if (submissionsEl) {
                submissionsEl.textContent = this.currentUser.submissions.length;
            }

            // Update reviews count - calculate by counting actual reviews by user
            let reviewCount = 0;
            this.snippets.forEach(snippet => {
                if (snippet.reviews) {
                    reviewCount += snippet.reviews.filter(r => r.reviewer === this.currentUser.username).length;
                }
            });
            
            const reviewsEl = document.getElementById('stat-reviews');
            if (reviewsEl) {
                reviewsEl.textContent = reviewCount;
            }

            // Update notifications count
            const notificationsEl = document.getElementById('stat-notifications');
            if (notificationsEl) {
                notificationsEl.textContent = this.currentUser.notifications || 0;
            }

            // Calculate and update average rating
            let totalRating = 0;
            let ratingCount = 0;
            this.currentUser.submissions.forEach(snippetId => {
                const snippet = this.snippets.get(snippetId);
                if (snippet && snippet.reviews && snippet.reviews.length > 0) {
                    snippet.reviews.forEach(review => {
                        totalRating += (review.correctness + review.readability + review.efficiency) / 3;
                        ratingCount += 1;
                    });
                }
            });
            
            const avgRatingEl = document.getElementById('stat-avg-rating');
            if (avgRatingEl) {
                avgRatingEl.textContent = ratingCount > 0 ? (totalRating / ratingCount).toFixed(1) : '--';
            }

            // Update recent submissions
            this.loadRecentSubmissions();

            // Update recent reviews
            this.loadRecentReviews();
        } catch (error) {
            console.error('Error updating dashboard stats:', error);
        }
    }

    // Refresh all relevant components after an action
    refreshAllComponents() {
        try {
            // Update dashboard stats even if not visible
            this.updateDashboardStatsOnly();

            // Refresh the current visible section
            this.refreshCurrentSection();

            // If on a different section, also update review queue and snippets
            const activeSection = document.querySelector('.section.visible');
            if (activeSection) {
                if (activeSection.id === 'review-section') {
                    this.loadReviewQueue();
                } else if (activeSection.id === 'snippets-section') {
                    this.filterSnippets();
                }
            }
        } catch (error) {
            console.error('Error refreshing all components:', error);
        }
    }

    // Load dashboard with error handling
    loadDashboard() {
        try {
            // Sync currentUser with map before loading to get latest data
            this.syncCurrentUserWithMap();
            
            if (!this.currentUser) {
                this.showToast('User not logged in', 'error');
                return;
            }

            const welcomeEl = document.getElementById('dashboard-welcome');
            if (welcomeEl) {
                welcomeEl.textContent = `Welcome back, ${this.currentUser.fullname}!`;
            }

            // Load user profile
            this.loadUserProfile();

            // Ensure current user has reviews array
            if (!this.currentUser.reviews || !Array.isArray(this.currentUser.reviews)) {
                this.currentUser.reviews = [];
            }
            if (!this.currentUser.submissions || !Array.isArray(this.currentUser.submissions)) {
                this.currentUser.submissions = [];
            }

            // Update stats
            let reviewCount = 0;
            this.snippets.forEach(snippet => {
                if (snippet.reviews) {
                    reviewCount += snippet.reviews.filter(r => r.reviewer === this.currentUser.username).length;
                }
            });
            
            const statsElements = {
                'stat-submissions': this.currentUser.submissions.length,
                'stat-reviews': reviewCount,
                'stat-notifications': this.currentUser.notifications || 0
            };

            for (const [id, value] of Object.entries(statsElements)) {
                const el = document.getElementById(id);
                if (el) {
                    el.textContent = value;
                }
            }

            // Calculate average rating
            let totalRating = 0;
            let ratingCount = 0;
            this.currentUser.submissions.forEach(snippetId => {
                const snippet = this.snippets.get(snippetId);
                if (snippet && snippet.reviews.length > 0) {
                    snippet.reviews.forEach(review => {
                        totalRating += (review.correctness + review.readability + review.efficiency) / 3;
                        ratingCount += 1;
                    });
                }
            });
            
            const avgRatingEl = document.getElementById('stat-avg-rating');
            if (avgRatingEl) {
                avgRatingEl.textContent = ratingCount > 0 ? (totalRating / ratingCount).toFixed(1) : '--';
            }

            // Load recent items
            this.loadRecentSubmissions();
            this.loadRecentReviews();
        } catch (error) {
            console.error('Error loading dashboard:', error);
            this.showToast('Error loading dashboard. Please try again.', 'error');
        }
    }

    // Load user profile information
    loadUserProfile() {
        try {
            if (!this.currentUser) return;

            const user = this.currentUser;
            
            // Populate profile information
            const profileElements = {
                'profile-fullname': user.fullname || 'Not Set',
                'profile-username': `@${user.username}`,
                'profile-email': user.email || 'N/A',
                'profile-age': user.age ? `${user.age} years` : 'N/A',
                'profile-phone': user.phone || 'N/A',
                'profile-state': user.state || 'N/A',
                'profile-city': user.city || 'N/A',
                'profile-stream': user.stream || 'N/A',
                'profile-joined': user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN') : 'N/A'
            };

            for (const [id, value] of Object.entries(profileElements)) {
                const el = document.getElementById(id);
                if (el) {
                    el.textContent = value;
                }
            }
        } catch (error) {
            console.error('Error loading user profile:', error);
        }
    }

    // Load recent submissions with error handling
    loadRecentSubmissions() {
        try {
            const container = document.getElementById('recent-submissions');
            if (!container) return;

            if (!this.currentUser) return;

            const recent = this.currentUser.submissions.slice(-3).reverse();

            if (recent.length === 0) {
                container.innerHTML = '<p class="empty-state">No submissions yet. <a href="#" data-section="submit">Submit one!</a></p>';
                return;
            }

            container.innerHTML = recent.map(snippetId => {
                const snippet = this.snippets.get(snippetId);
                if (!snippet) return '';
                return `
                    <div class="item-card" onclick="app.showSnippetDetails('${this.escapeHtml(snippet.id)}')">
                        <div class="item-title">${this.escapeHtml(snippet.description)}</div>
                        <div class="item-meta">
                            <span class="tag">${this.escapeHtml(snippet.tag)}</span>
                            <span>${snippet.reviews.length} reviews</span>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (error) {
            console.error('Error loading recent submissions:', error);
        }
    }

    // Load recent reviews with error handling
    loadRecentReviews() {
        try {
            const container = document.getElementById('recent-reviews');
            if (!container) return;

            if (!this.currentUser) return;

            let recentReviews = [];
            // Collect reviews that YOU have written (not reviews on your submissions)
            this.snippets.forEach((snippet) => {
                snippet.reviews.forEach(review => {
                    if (review.reviewer === this.currentUser.username) {
                        recentReviews.push({
                            ...review,
                            snippetId: snippet.id,
                            snippetDesc: snippet.description,
                            authorName: snippet.submittedBy
                        });
                    }
                });
            });

            recentReviews = recentReviews.slice(-3).reverse();

            if (recentReviews.length === 0) {
                container.innerHTML = '<p class="empty-state">No reviews yet.</p>';
                return;
            }

            container.innerHTML = recentReviews.map(review => `
                <div class="item-card">
                    <div class="item-title">Review of ${this.escapeHtml(review.authorName)}'s code</div>
                    <div class="item-meta">
                        <span>${review.correctness + review.readability + review.efficiency}/15 points</span>
                        <span>"${this.escapeHtml(review.feedback.substring(0, 40))}..."</span>
                    </div>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error loading recent reviews:', error);
        }
    }

    // Load review queue with error handling
    loadReviewQueue() {
        try {
            const container = document.getElementById('review-queue');
            if (!container) return;

            if (!this.currentUser) {
                container.innerHTML = '<p class="empty-state">Please log in to review code.</p>';
                return;
            }

            // Get snippets not submitted by current user and not yet reviewed
            const available = Array.from(this.snippets.values()).filter(snippet => 
                snippet.submittedBy !== this.currentUser.username &&
                !snippet.reviews.some(r => r.reviewer === this.currentUser.username)
            );

            if (available.length === 0) {
                container.innerHTML = '<p class="empty-state">No snippets available to review. Check back later! 😊</p>';
                return;
            }

            container.innerHTML = available.map(snippet => `
                <div class="review-card">
                    <div class="review-card-header">
                        <div class="review-card-title">${this.escapeHtml(snippet.description)}</div>
                        <div class="review-card-author">by ${this.escapeHtml(snippet.submittedBy)}</div>
                    </div>
                    <div class="review-card-body">
                        <div class="review-card-code">${this.escapeHtml(snippet.code.substring(0, 200))}${snippet.code.length > 200 ? '...' : ''}</div>
                        <div class="review-card-meta">
                            <span class="tag">${this.escapeHtml(snippet.tag)}</span>
                            <button class="review-btn" onclick="app.openReviewModal('${this.escapeHtml(snippet.id)}')">Review Now</button>
                        </div>
                    </div>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error loading review queue:', error);
            this.showToast('Error loading review queue. Please try again.', 'error');
        }
    }

    // Load snippets
    loadSnippets() {
        try {
            this.filterSnippets();
        } catch (error) {
            console.error('Error loading snippets:', error);
            this.showToast('Error loading snippets. Please try again.', 'error');
        }
    }

    // Load leaderboard with user rankings by average rating
    loadLeaderboard() {
        try {
            const container = document.getElementById('leaderboard-container');
            if (!container) return;

            // Calculate average rating for each user with submissions
            const userRatings = [];

            this.users.forEach((user, username) => {
                if (!user.submissions || user.submissions.length === 0) return;

                let totalRating = 0;
                let ratingCount = 0;
                let submissionCount = 0;

                user.submissions.forEach(snippetId => {
                    const snippet = this.snippets.get(snippetId);
                    if (snippet) {
                        submissionCount += 1;
                        if (snippet.reviews && snippet.reviews.length > 0) {
                            snippet.reviews.forEach(review => {
                                const avgReview = (review.correctness + review.readability + review.efficiency) / 3;
                                totalRating += avgReview;
                                ratingCount += 1;
                            });
                        }
                    }
                });

                if (ratingCount > 0) {
                    const avgRating = totalRating / ratingCount;
                    userRatings.push({
                        username: username,
                        displayName: user.displayName || user.fullname || username,
                        avgRating: avgRating,
                        reviewCount: ratingCount,
                        submissionCount: submissionCount
                    });
                } else if (submissionCount > 0) {
                    // Show users with submissions but no ratings yet
                    userRatings.push({
                        username: username,
                        displayName: user.displayName || user.fullname || username,
                        avgRating: 0,
                        reviewCount: 0,
                        submissionCount: submissionCount
                    });
                }
            });

            // Sort by average rating (descending)
            userRatings.sort((a, b) => b.avgRating - a.avgRating);

            if (userRatings.length === 0) {
                container.innerHTML = '<p class="empty-state">No submissions yet. <a href="#" data-section="submit">Submit code</a> to join the leaderboard!</p>';
                return;
            }

            // Generate leaderboard HTML
            const medals = ['🥇', '🥈', '🥉'];
            const leaderboardHTML = userRatings.map((user, index) => {
                const medal = medals[index] || '  ';
                const rating = user.avgRating > 0 ? user.avgRating.toFixed(1) : '--';
                const stars = user.avgRating > 0 ? '⭐'.repeat(Math.round(user.avgRating)) : 'No ratings';

                return `
                    <div class="leaderboard-row ${index < 3 ? 'top-' + (index + 1) : ''}">
                        <div class="leaderboard-rank">
                            <span class="medal">${medal}</span>
                            <span class="rank-number">#${index + 1}</span>
                        </div>
                        <div class="leaderboard-user">
                            <div class="user-name">${this.escapeHtml(user.displayName)}</div>
                            <div class="user-username">@${this.escapeHtml(user.username)}</div>
                        </div>
                        <div class="leaderboard-stats">
                            <div class="stat-item">
                                <span class="stat-label">Submissions</span>
                                <span class="stat-value">${user.submissionCount}</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-label">Reviews</span>
                                <span class="stat-value">${user.reviewCount}</span>
                            </div>
                        </div>
                        <div class="leaderboard-rating">
                            <div class="rating-display">${rating}</div>
                            <div class="stars-display">${stars}</div>
                        </div>
                    </div>
                `;
            }).join('');

            container.innerHTML = `
                <div class="leaderboard-table">
                    ${leaderboardHTML}
                </div>
            `;
        } catch (error) {
            console.error('Error loading leaderboard:', error);
            this.showToast('Error loading leaderboard. Please try again.', 'error');
        }
    }

    // Filter snippets with error handling
    filterSnippets() {
        try {
            const searchInput = document.getElementById('search-input');
            const filterTag = document.getElementById('filter-tag');
            const container = document.getElementById('snippets-grid');

            if (!container) return;

            const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
            const selectedTag = filterTag ? filterTag.value.toLowerCase() : '';

            let filtered = Array.from(this.snippets.values()).filter(snippet => {
                const matchesSearch = snippet.description.toLowerCase().includes(searchTerm) ||
                                    snippet.code.toLowerCase().includes(searchTerm);
                const matchesTag = !selectedTag || snippet.tag === selectedTag;
                return matchesSearch && matchesTag;
            });

            if (filtered.length === 0) {
                container.innerHTML = '<p class="empty-state">No snippets found. Try adjusting your filters. 🔍</p>';
                return;
            }

            container.innerHTML = filtered.map(snippet => {
                const avgRating = this.getAverageRating(snippet);
                const canReview = this.currentUser && 
                                 snippet.submittedBy !== this.currentUser.username && 
                                 !snippet.reviews.some(r => r.reviewer === this.currentUser.username);
                
                return `
                    <div class="snippet-card">
                        <div class="snippet-card-header">
                            <div class="snippet-card-title">${this.escapeHtml(snippet.description.substring(0, 50))}</div>
                            <div class="snippet-card-author">by ${this.escapeHtml(snippet.submittedBy)}</div>
                        </div>
                        <div class="snippet-card-body">
                            <p class="snippet-description">${this.escapeHtml(snippet.description.substring(0, 100))}</p>
                            <div class="snippet-code-preview">${this.escapeHtml(snippet.code.substring(0, 250))}${snippet.code.length > 250 ? '...' : ''}</div>
                            <div class="snippet-footer">
                                <div class="snippet-rating">
                                    <span class="tag">${this.escapeHtml(snippet.tag)}</span>
                                    <span class="stars">${avgRating > 0 ? '⭐'.repeat(Math.round(avgRating)) : 'No ratings'}</span>
                                </div>
                                <div class="snippet-actions">
                                    <button class="btn btn-small btn-details" onclick="app.showSnippetDetails('${this.escapeHtml(snippet.id)}')">Details</button>
                                    ${canReview ? `<button class="btn btn-small btn-primary" onclick="app.openReviewModal('${this.escapeHtml(snippet.id)}')">Review</button>` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        } catch (error) {
            console.error('Error filtering snippets:', error);
            this.showToast('Error filtering snippets. Please tr again.', 'error');
        }
    }

    // Open review modal with error handling
    openReviewModal(snippetId) {
        try {
            if (!this.currentUser) {
                this.showToast('Please log in to write reviews', 'error');
                return;
            }

            if (!snippetId) {
                this.showToast('Invalid snippet ID', 'error');
                return;
            }

            const snippet = this.snippets.get(snippetId);
            if (!snippet) {
                this.showToast('Snippet not found', 'error');
                return;
            }

            // Check if already reviewed
            if (snippet.reviews.some(r => r.reviewer === this.currentUser.username)) {
                this.showToast('You already reviewed this snippet', 'error');
                return;
            }

            // Check if own snippet
            if (snippet.submittedBy === this.currentUser.username) {
                this.showToast('You cannot review your own snippet', 'error');
                return;
            }

            // Populate preview
            const titleEl = document.getElementById('preview-title');
            const authorEl = document.getElementById('preview-author');
            const codeEl = document.getElementById('preview-code');

            if (titleEl) titleEl.textContent = this.escapeHtml(snippet.description);
            if (authorEl) authorEl.textContent = `by ${this.escapeHtml(snippet.submittedBy)}`;
            if (codeEl) codeEl.querySelector('code').textContent = snippet.code;

            // Reset form
            const reviewForm = document.getElementById('review-form');
            if (reviewForm) {
                reviewForm.reset();
                reviewForm.setAttribute('data-snippet-id', snippetId);
            }

            document.querySelectorAll('.rating-value').forEach(el => el.textContent = '3');
            document.querySelectorAll('.slider').forEach(el => el.value = '3');

            const reviewModal = document.getElementById('review-modal');
            if (reviewModal) {
                reviewModal.classList.add('active');
            }
        } catch (error) {
            console.error('Error opening review modal:', error);
            this.showToast('Error opening review modal. Please try again.', 'error');
        }
    }

    // Show snippet details modal with error handling
    showSnippetDetails(snippetId) {
        try {
            if (!snippetId) {
                this.showToast('Invalid snippet ID', 'error');
                return;
            }

            const snippet = this.snippets.get(snippetId);
            if (!snippet) {
                this.showToast('Snippet not found', 'error');
                return;
            }

            const titleEl = document.getElementById('details-title');
            const authorEl = document.getElementById('details-author');
            const tagEl = document.getElementById('details-tag');
            const ratingEl = document.getElementById('details-avg-rating');
            const codeEl = document.getElementById('details-code');

            if (titleEl) titleEl.textContent = this.escapeHtml(snippet.description);
            if (authorEl) authorEl.textContent = this.escapeHtml(snippet.submittedBy);
            if (tagEl) tagEl.textContent = this.escapeHtml(snippet.tag);
            if (ratingEl) ratingEl.textContent = this.getAverageRating(snippet).toFixed(1);
            if (codeEl) codeEl.querySelector('code').textContent = snippet.code;

            // Load reviews
            this.loadSnippetReviews(snippet);

            const detailsModal = document.getElementById('details-modal');
            if (detailsModal) {
                detailsModal.classList.add('active');
            }
        } catch (error) {
            console.error('Error showing snippet details:', error);
            this.showToast('Error loading snippet details. Please try again.', 'error');
        }
    }

    // Load snippet reviews with error handling
    loadSnippetReviews(snippet) {
        try {
            const container = document.getElementById('reviews-list');
            const countEl = document.getElementById('reviews-count');

            if (!container) return;

            if (countEl) countEl.textContent = snippet.reviews.length;

            if (snippet.reviews.length === 0) {
                container.innerHTML = '<p class="empty-state">No reviews yet. Be the first to review! ⭐</p>';
                return;
            }

            container.innerHTML = snippet.reviews.map(review => `
                <div class="review-item">
                    <div class="review-header">
                        <span class="review-author">${this.escapeHtml(review.reviewer)}</span>
                        <span class="review-date">${new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div class="review-ratings">
                        <div class="rating-item">
                            <span class="rating-label">Correctness:</span>
                            <span class="rating-score">${review.correctness}/5</span>
                        </div>
                        <div class="rating-item">
                            <span class="rating-label">Readability:</span>
                            <span class="rating-score">${review.readability}/5</span>
                        </div>
                        <div class="rating-item">
                            <span class="rating-label">Efficiency:</span>
                            <span class="rating-score">${review.efficiency}/5</span>
                        </div>
                    </div>
                    <p class="review-text">${this.escapeHtml(review.feedback)}</p>
                </div>
            `).join('');
        } catch (error) {
            console.error('Error loading snippet reviews:', error);
        }
    }

    // Get average rating for snippet with error handling
    getAverageRating(snippet) {
        try {
            if (!snippet || !snippet.reviews || snippet.reviews.length === 0) {
                return 0;
            }
            
            const sum = snippet.reviews.reduce((acc, review) => {
                const avg = (review.correctness + review.readability + review.efficiency) / 3;
                return acc + avg;
            }, 0);
            
            return sum / snippet.reviews.length;
        } catch (error) {
            console.error('Error calculating average rating:', error);
            return 0;
        }
    }

    // Show toast notification
    showToast(message, type = 'info') {
        try {
            const toast = document.getElementById('toast');
            if (toast) {
                toast.textContent = message;
                toast.className = `toast show ${type}`;
                setTimeout(() => {
                    if (toast) {
                        toast.classList.remove('show');
                    }
                }, 3000);
            }
        } catch (error) {
            console.error('Error showing toast:', error);
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }

    // Escape HTML
    escapeHtml(text) {
        try {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        } catch (error) {
            console.error('Error escaping HTML:', error);
            return String(text).replace(/[&<>"']/g, c => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
            }[c]));
        }
    }

    // Save to localStorage with error handling
    // Theme Management
    loadTheme() {
        try {
            const savedTheme = localStorage.getItem('snapgrade-theme');
            this.isDarkMode = savedTheme === null ? true : savedTheme === 'dark';
            this.applyTheme();
        } catch (error) {
            console.error('Error loading theme:', error);
            this.isDarkMode = true;
            this.applyTheme();
        }
    }

    toggleTheme() {
        try {
            this.isDarkMode = !this.isDarkMode;
            this.applyTheme();
            localStorage.setItem('snapgrade-theme', this.isDarkMode ? 'dark' : 'light');
            
            // Update theme toggle button
            const themeToggle = document.getElementById('theme-toggle');
            if (themeToggle) {
                themeToggle.textContent = this.isDarkMode ? '🌙' : '☀️';
                themeToggle.style.animation = 'none';
                setTimeout(() => {
                    themeToggle.style.animation = '';
                }, 10);
            }
        } catch (error) {
            console.error('Error toggling theme:', error);
        }
    }

    applyTheme() {
        try {
            const html = document.documentElement;
            if (this.isDarkMode) {
                html.style.colorScheme = 'dark';
                document.body.classList.remove('light-mode');
            } else {
                html.style.colorScheme = 'light';
                document.body.classList.add('light-mode');
            }
        } catch (error) {
            console.error('Error applying theme:', error);
        }
    }

    saveToStorage() {
        try {
            // Ensure currentUser is synced with the map before saving
            if (this.currentUser) {
                const username = this.currentUser.username;
                const userInMap = this.users.get(username);
                if (userInMap) {
                    // Merge current user data into map user
                    Object.assign(userInMap, this.currentUser);
                }
            }
            
            const data = {
                currentUser: this.currentUser,
                users: Array.from(this.users.entries()),
                snippets: Array.from(this.snippets.entries()),
                snippetCounter: this.snippetCounter,
                reviewCounter: this.reviewCounter
            };
            localStorage.setItem('snapgrade-data', JSON.stringify(data));
        } catch (error) {
            if (error.name === 'QuotaExceededError') {
                console.error('localStorage quota exceeded:', error);
                this.showToast('Storage limit exceeded. Try clearing old data.', 'warning');
            } else {
                console.error('Error saving to storage:', error);
                this.showToast('Error saving data. Changes may not persist.', 'error');
            }
        }
    }

    // Sync current user with users map - ensures they reference the same object
    syncCurrentUserWithMap() {
        try {
            if (this.currentUser) {
                const username = this.currentUser.username;
                // Always get the canonical reference from the users map
                const userInMap = this.users.get(username);
                if (userInMap) {
                    // Merge any local changes back to the map
                    Object.assign(userInMap, this.currentUser);
                    // Now set currentUser to reference the map's object
                    this.currentUser = userInMap;
                }
            }
        } catch (error) {
            console.error('Error syncing current user:', error);
        }
    }

    // Ensure all users have the reviews array initialized
    ensureUserReviewsArray() {
        try {
            // For all users in the map
            this.users.forEach((user) => {
                if (!user.reviews || !Array.isArray(user.reviews)) {
                    user.reviews = [];
                }
                if (!user.submissions || !Array.isArray(user.submissions)) {
                    user.submissions = [];
                }
                if (user.notifications === undefined) {
                    user.notifications = 0;
                }
            });
            
            // For current user
            if (this.currentUser) {
                if (!this.currentUser.reviews || !Array.isArray(this.currentUser.reviews)) {
                    this.currentUser.reviews = [];
                }
                if (!this.currentUser.submissions || !Array.isArray(this.currentUser.submissions)) {
                    this.currentUser.submissions = [];
                }
                if (this.currentUser.notifications === undefined) {
                    this.currentUser.notifications = 0;
                }
            }
        } catch (error) {
            console.error('Error ensuring user reviews array:', error);
        }
    }

    // Load from localStorage with error handling
    loadFromStorage() {
        try {
            const data = localStorage.getItem('snapgrade-data');
            if (data) {
                try {
                    const parsed = JSON.parse(data);
                    this.currentUser = parsed.currentUser;
                    this.users = new Map(parsed.users || []);
                    this.snippets = new Map(parsed.snippets || []);
                    this.snippetCounter = parsed.snippetCounter || 1;
                    this.reviewCounter = parsed.reviewCounter || 1;
                    
                    // Ensure all users have reviews array initialized
                    this.ensureUserReviewsArray();
                    
                    // Sync currentUser to reference the actual user object in the map
                    this.syncCurrentUserWithMap();
                } catch (parseError) {
                    console.error('Error parsing stored data:', parseError);
                    localStorage.removeItem('snapgrade-data');
                    this.users.clear();
                    this.snippets.clear();
                }
            }

            // Add demo data if empty
            if (this.users.size === 0) {
                this.addDemoData();
            }
        } catch (error) {
            console.error('Error loading from storage:', error);
            this.showToast('Error loading session data', 'error');
            this.addDemoData();
        }
    }

    // Add demo data with error handling
    addDemoData() {
        try {
            // Demo users
            const demoUsers = [
                { username: 'alice', displayName: 'Alice Developer', submissions: [], reviews: [], notifications: 0, createdAt: new Date().toISOString() },
                { username: 'bob', displayName: 'Bob Coder', submissions: [], reviews: [], notifications: 0, createdAt: new Date().toISOString() },
                { username: 'charlie', displayName: 'Charlie Engineer', submissions: [], reviews: [], notifications: 0, createdAt: new Date().toISOString() }
            ];

            demoUsers.forEach(user => this.users.set(user.username, user));

            // Demo snippets
            const demoSnippets = [
                {
                    id: 'SNP-001',
                    submittedBy: 'alice',
                    tag: 'python',
                    description: 'Binary Search Implementation',
                    code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
                    reviews: [
                        {
                            id: 'REV-001',
                            reviewer: 'bob',
                            correctness: 5,
                            readability: 4,
                            efficiency: 5,
                            feedback: 'Great implementation! Clean and efficient.',
                            createdAt: new Date().toISOString()
                        }
                    ],
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'SNP-002',
                    submittedBy: 'bob',
                    tag: 'javascript',
                    description: 'Async/Await Promise Handler',
                    code: `async function fetchUserData(userId) {
    try {
        const response = await fetch(\`/api/users/\${userId}\`);
        if (!response.ok) {
            throw new Error('User not found');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error:', error.message);
        return null;
    }
}`,
                    reviews: [],
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'SNP-003',
                    submittedBy: 'charlie',
                    tag: 'java',
                    description: 'Bubble Sort Algorithm',
                    code: `public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
}`,
                    reviews: [
                        {
                            id: 'REV-002',
                            reviewer: 'alice',
                            correctness: 5,
                            readability: 4,
                            efficiency: 2,
                            feedback: 'Works correctly but consider quicksort for better efficiency on large datasets.',
                            createdAt: new Date().toISOString()
                        }
                    ],
                    createdAt: new Date().toISOString()
                }
            ];

            demoSnippets.forEach(snippet => {
                this.snippets.set(snippet.id, snippet);
                const author = this.users.get(snippet.submittedBy);
                if (author) {
                    author.submissions.push(snippet.id);
                }
                // Track reviews
                snippet.reviews.forEach(review => {
                    const reviewer = this.users.get(review.reviewer);
                    if (reviewer) {
                        reviewer.reviews.push(snippet.id);
                    }
                });
            });

            this.snippetCounter = 4;
            this.reviewCounter = 3;
            this.saveToStorage();
        } catch (error) {
            console.error('Error adding demo data:', error);
        }
    }
}

// Initialize app
const app = new SnapGradeApp();


