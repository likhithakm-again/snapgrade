// SnapGrade Frontend - API Integration Guide
// This file shows how to integrate the frontend with your Java backend

/**
 * STEP 1: Create a new file called `api.js` in the frontend directory
 * and add the following API service class.
 * 
 * Then, at the bottom of app.js, add:
 *   const api = new SnapGradeAPI('http://localhost:8080'); // Adjust URL as needed
 *   // Replace all localStorage calls with API calls (see examples below)
 */

class SnapGradeAPI {
    constructor(baseURL) {
        this.baseURL = baseURL || 'http://localhost:8080/api';
        this.token = localStorage.getItem('snapgrade-token');
    }

    // Set auth token
    setToken(token) {
        this.token = token;
        localStorage.setItem('snapgrade-token', token);
    }

    // Common fetch wrapper
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers
            });

            if (!response.ok) {
                if (response.status === 401) {
                    this.token = null;
                    localStorage.removeItem('snapgrade-token');
                    window.location.href = '/';
                    throw new Error('Unauthorized');
                }
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // AUTHENTICATION ENDPOINTS
    async registerUser(username, displayName) {
        const response = await this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ username, displayName })
        });
        this.setToken(response.token);
        return response.user;
    }

    async loginUser(username) {
        const response = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username })
        });
        this.setToken(response.token);
        return response.user;
    }

    async getCurrentUser() {
        return this.request('/auth/me');
    }

    async logout() {
        this.token = null;
        localStorage.removeItem('snapgrade-token');
    }

    // USER ENDPOINTS
    async getUser(username) {
        return this.request(`/users/${username}`);
    }

    async getUserSubmissions(username) {
        return this.request(`/users/${username}/submissions`);
    }

    async getUserReviews(username) {
        return this.request(`/users/${username}/reviews`);
    }

    async getUserStats(username) {
        return this.request(`/users/${username}/stats`);
    }

    // SNIPPET ENDPOINTS
    async submitSnippet(code, tag, description) {
        return this.request('/snippets', {
            method: 'POST',
            body: JSON.stringify({ code, tag, description })
        });
    }

    async getAllSnippets() {
        return this.request('/snippets');
    }

    async getSnippet(snippetId) {
        return this.request(`/snippets/${snippetId}`);
    }

    async getSnippetsByTag(tag) {
        return this.request(`/snippets/tag/${tag}`);
    }

    async searchSnippets(query) {
        return this.request(`/snippets/search?q=${encodeURIComponent(query)}`);
    }

    async getSnippetsAvailableForReview() {
        return this.request('/snippets/available-for-review');
    }

    // REVIEW ENDPOINTS
    async submitReview(snippetId, correctness, readability, efficiency, feedback) {
        return this.request(`/snippets/${snippetId}/reviews`, {
            method: 'POST',
            body: JSON.stringify({
                correctness,
                readability,
                efficiency,
                feedback
            })
        });
    }

    async getSnippetReviews(snippetId) {
        return this.request(`/snippets/${snippetId}/reviews`);
    }

    async getSnippetAverageRating(snippetId) {
        return this.request(`/snippets/${snippetId}/rating`);
    }

    // NOTIFICATION ENDPOINTS
    async getNotifications() {
        return this.request('/notifications');
    }

    async markNotificationAsRead(notificationId) {
        return this.request(`/notifications/${notificationId}/read`, {
            method: 'PUT'
        });
    }

    async clearNotifications() {
        return this.request('/notifications', {
            method: 'DELETE'
        });
    }
}

/**
 * STEP 2: Update the SnapGradeApp class to use the API
 * 
 * Replace methods like handleLogin, handleRegister, handleSubmitCode, etc.
 * with API calls. Examples:
 */

// EXAMPLE: Updated handleLogin method
/*
async handleLogin(form) {
    const username = document.getElementById('login-username').value.trim().toLowerCase();

    if (!username) {
        this.showToast('Please enter a username', 'error');
        return;
    }

    try {
        const user = await this.api.loginUser(username);
        this.currentUser = user;
        this.hideAuthSection();
        this.showToast(`Welcome back, ${user.displayName}!`, 'success');
        this.navigateToSection('dashboard');
        form.reset();
    } catch (error) {
        this.showToast('Login failed. User not found.', 'error');
    }
}
*/

// EXAMPLE: Updated handleSubmitCode method
/*
async handleSubmitCode(form) {
    if (!this.currentUser) {
        this.showToast('Please log in first', 'error');
        return;
    }

    const tag = document.getElementById('code-tag').value;
    const description = document.getElementById('code-description').value.trim();
    const code = document.getElementById('code-editor').value.trim();

    if (!tag || !description || !code) {
        this.showToast('Please fill in all fields', 'error');
        return;
    }

    try {
        const snippet = await this.api.submitSnippet(code, tag, description);
        this.showToast('Code submitted successfully!', 'success');
        form.reset();
        
        // Refresh snippets list
        await this.loadSnippets();
        this.navigateToSection('snippets');
    } catch (error) {
        this.showToast('Failed to submit code', 'error');
    }
}
*/

// EXAMPLE: Updated loadReviewQueue method
/*
async loadReviewQueue() {
    const container = document.getElementById('review-queue');

    try {
        const snippets = await this.api.getSnippetsAvailableForReview();

        if (snippets.length === 0) {
            container.innerHTML = '<p class="empty-state">No snippets available to review.</p>';
            return;
        }

        container.innerHTML = snippets.map(snippet => `
            <div class="review-card">
                <div class="review-card-header">
                    <div class="review-card-title">${this.escapeHtml(snippet.description)}</div>
                    <div class="review-card-author">by ${this.escapeHtml(snippet.submittedBy)}</div>
                </div>
                <div class="review-card-body">
                    <div class="review-card-code">${this.escapeHtml(snippet.code.substring(0, 200))}</div>
                    <div class="review-card-meta">
                        <span class="tag">${snippet.tag}</span>
                        <button class="review-btn" onclick="app.openReviewModal('${snippet.id}')">Review Now</button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        this.showToast('Failed to load review queue', 'error');
    }
}
*/

// EXAMPLE: Updated handleSubmitReview method
/*
async handleSubmitReview(form) {
    if (!this.currentUser) {
        this.showToast('Please log in first', 'error');
        return;
    }

    const correctness = parseInt(document.getElementById('rating-correctness').value);
    const readability = parseInt(document.getElementById('rating-readability').value);
    const efficiency = parseInt(document.getElementById('rating-efficiency').value);
    const feedback = document.getElementById('review-feedback').value.trim();

    if (!feedback) {
        this.showToast('Please provide feedback', 'error');
        return;
    }

    const snippetId = form.dataset.snippetId;

    try {
        await this.api.submitReview(snippetId, correctness, readability, efficiency, feedback);
        this.showToast('Review submitted successfully!', 'success');
        document.getElementById('review-modal').classList.remove('active');
        form.reset();
        
        // Refresh review queue and dashboard
        await this.loadReviewQueue();
        await this.loadDashboard();
    } catch (error) {
        this.showToast('Failed to submit review', 'error');
    }
}
*/

/**
 * STEP 3: Update constructor to initialize API
 */

// At the top of SnapGradeApp constructor, add:
/*
this.api = new SnapGradeAPI(
    process.env.REACT_APP_API_URL || 'http://localhost:8080/api'
);
*/

/**
 * STEP 4: Handle CORS on the Java Backend
 * 
 * Add CORS configuration to your Java backend (Spring):
 * 
 * @Configuration
 * public class WebConfig implements WebMvcConfigurer {
 *     @Override
 *     public void addCorsMappings(CorsRegistry registry) {
 *         registry.addMapping("/api/**")
 *             .allowedOrigins("http://localhost:8000", "http://localhost:3000")
 *             .allowedMethods("GET", "POST", "PUT", "DELETE")
 *             .allowedHeaders("*")
 *             .allowCredentials(true)
 *             .maxAge(3600);
 *     }
 * }
 */

/**
 * STEP 5: Expected Java Backend Response Format
 */

// Login Response Example:
const loginResponse = {
    token: "jwt-token-here",
    user: {
        id: "user-1",
        username: "alice",
        displayName: "Alice Developer",
        submissions: ["SNP-001", "SNP-002"],
        reviews: ["SNP-003"],
        notifications: 2,
        createdAt: "2024-01-15T10:30:00Z"
    }
};

// Snippet Response Example:
const snippetResponse = {
    id: "SNP-001",
    submittedBy: "alice",
    code: "function hello() { console.log('Hello'); }",
    tag: "javascript",
    description: "Simple hello world function",
    reviews: [
        {
            id: "REV-001",
            reviewer: "bob",
            correctness: 5,
            readability: 4,
            efficiency: 5,
            feedback: "Great code!",
            createdAt: "2024-01-15T11:00:00Z"
        }
    ],
    averageRating: 4.67,
    createdAt: "2024-01-15T10:30:00Z"
};

// Error Response Example:
const errorResponse = {
    error: "Unauthorized",
    message: "User not found",
    statusCode: 404
};

/**
 * DEPLOYMENT NOTES:
 * 
 * 1. Environment Variables:
 *    - Set REACT_APP_API_URL to your production API URL
 *    - Update API_URL in app.js for production
 * 
 * 2. Production Checklist:
 *    - Remove all console.log() statements
 *    - Enable minification
 *    - Set up proper error handling
 *    - Configure proper CORS headers
 *    - Use HTTPS in production
 *    - Implement proper authentication (JWT tokens)
 *    - Set up rate limiting
 *    - Enable request/response compression
 * 
 * 3. Performance:
 *    - Implement pagination for large result sets
 *    - Add request caching
 *    - Use debouncing for search
 *    - Lazy load images/content
 */

export { SnapGradeAPI };
