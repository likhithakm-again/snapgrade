# SnapGrade — Peer Code Review Platform
A full-stack peer code review system with a Java CLI backend and modern web frontend, enabling students to anonymously submit code snippets and review each other's work with structured ratings and feedback.

## 🚀 Quick Start

### Backend (Java CLI)
```bash
cd src
chmod +x ../run.sh
../run.sh
```

### Frontend (Web)
```bash
cd frontend
# Using Python
python -m http.server 8000
# Then open http://localhost:8000
```

---

## 📋 Project Overview

### Backend: Java CLI Application
A robust console-based application for managing peer code reviews with advanced data structures and serialization.

**Key Features:**
- ✅ User registration/login with password validation
- 📝 Submit code snippets with tags and descriptions
- 👥 Anonymous peer reviews (3-scale ratings)
- 📊 Leaderboard ranked by average ratings (TreeMap)
- 🔍 Search snippets by tag (HashMap)
- 📈 Review queue prioritization (PriorityQueue)
- 📄 Export feedback reports to .txt
- 💾 Save & reload sessions (Java Serialization)
- 🔔 Background notification thread for new reviews

| Structure | Use Case | Complexity |
|-----------|----------|-----------|
| HashMap | User & snippet lookup | O(1) average |
| TreeMap | Sorted leaderboard | O(log n) |
| ArrayList | Reviews list | O(1) append |
| PriorityQueue | Review queue (least-reviewed first) | O(log n) |

---

### Frontend: Modern Web Application
A responsive, visually stunning web interface with glassmorphism effects and smooth animations.

**Key Features:**
- 🎨 Dark theme with neon accents (Kiro Dev inspired)
- 🔐 User authentication with localStorage persistence
- 📝 Code submission with language categorization
- 👥 Dedicated review queue
- ⭐ 3-dimensional rating system (Correctness, Readability, Efficiency)
- 🔍 Real-time search & filtering
- 📊 Personal dashboard with stats
- 🏆 **NEW**: Leaderboard with top-3 rankings
- 💬 Toast notifications
- 📱 Fully responsive design

**Tech Stack:**
- HTML5
- CSS3 (with CSS Grid, Flexbox, Glassmorphism)
- Vanilla JavaScript (No frameworks!)
- localStorage API

**Design Highlights:**
- **Colors**: Cyan primary (#00E5FF), Purple secondary (#6D28D9)
- **Fonts**: Poppins, Source Code Pro, Bitcount Grid Double
- **Animations**: Smooth transitions, fade-in effects, hover states
- **Accessibility**: High contrast ratios, semantic HTML

---

## 📁 Project Structure

```
snapgrade_clean/
├── src/
│   ├── Main.java
│   └── sg/
│       ├── model/          (Core data models)
│       ├── interfaces/     (Contracts & patterns)
│       ├── service/        (Business logic)
│       ├── exceptions/     (Custom errors)
│       ├── storage/        (Persistence layer)
│       └── ui/             (Console interface)
├── frontend/
│   ├── index.html          (Main HTML)
│   ├── styles.css          (All styling)
│   ├── app.js             (Application logic)
│   ├── login.html         (Login page)
│   └── README.md
├── run.sh                  (Backend launcher for Unix/Linux/Mac)
├── run.bat                 (Backend launcher for Windows)
├── README.md               (This file)
└── sources.txt             (Source files list)
```

---

## 🔌 API Endpoints (For Backend Integration)

The frontend is currently standalone with localStorage. To integrate with a real backend, implement these endpoints:

```
Authentication:
  POST /api/auth/register   → Create new user account
  POST /api/auth/login      → Authenticate user

Users:
  GET  /api/users/:id       → Get user profile
  GET  /api/users/:id/stats → Get user statistics

Code Snippets:
  POST /api/snippets        → Submit code for review
  GET  /api/snippets        → Get all snippets
  GET  /api/snippets/:id    → Get specific snippet

Reviews:
  POST /api/reviews         → Submit review on snippet
  GET  /api/reviews/:id     → Get reviews for snippet

Rankings:
  GET  /api/leaderboard     → Get users ranked by rating
  GET  /api/leaderboard/reviewers → Get reviewers ranked by count
```

---

## 🎯 Features Breakdown

### Backend Features

#### 1. User Management
- Password validation: 8+ chars, 1 number, 1 capital, alphanumeric only
- Username persistence
- User profile with personal stats

#### 2. Code Submission
- Unique snippet IDs
- Language/tag categorization
- Description and full code storage
- Metadata (submission date, author)

#### 3. Code Review System
- Anonymous reviews (3 ratings per review)
- **Ratings**: Correctness (1-5), Readability (1-5), Efficiency (1-5)
- Text feedback field
- Prevents reviewing own snippets
- Prevents duplicate reviews

#### 4. Leaderboard
- TreeMap sorted by average rating (descending)
- Top developers ranked
- Automatic updates

#### 5. Search & Filtering
- Find snippets by tag
- View reviews by snippet
- User-specific submission tracking

#### 6. Session Management
- Save entire session to disk
- Load previous sessions
- Java Serialization for persistence

### Frontend Features

#### 1. Authentication Section
- Dual-tab interface (Login/Register)
- Form validation
- Session persistence via localStorage

#### 2. Dashboard
- 4-stat overview (Submissions, Reviews Done, Avg Rating, New Reviews)
- Recent submissions list
- Recent reviews feedback
- User profile card

#### 3. Submit Code Section
- Code editor textarea
- Language/tag dropdown
- Description input
- Real-time character count

#### 4. Review Queue
- Card view of reviewable snippets
- Code preview
- Author name (non-anonymous display)
- One-click review button

#### 5. Explore Snippets
- Grid view (3-col responsive)
- Real-time search by title/code
- Filter by language tag
- Rating display
- Sort by relevance

#### 6. Leaderboard (NEW!)
- Top 3 medal display (🥇🥈🥉)
- User rankings by average rating
- Submission & review counts
- Star ratings
- Responsive layout

#### 7. Visual Components
- **Modals**: Review submission, snippet details
- **Toast Notifications**: Success, error, warning messages
- **Responsive Grid**: 768px & 480px breakpoints
- **Theme Toggle**: Dark/Light mode (Dark default)

---

## 📖 How to Use

### Backend Flow
1. **Compile**: Run `./run.sh` or `./run.bat`
2. **Register**: Create account with username & password
3. **Login**: Authenticate with credentials
4. **Submit**: Enter code snippet with tag and description
5. **Review**: Gets queued, can review others' code
6. **Rate**: Provide 3 ratings (1-5 each) + feedback
7. **Leaderboard**: View top-rated developers
8. **Save**: Session auto-saves to disk

### Frontend Flow
1. **Navigate**: Open `http://localhost:8000` or double-click `index.html`
2. **Register/Login**: Create account or use demo accounts
3. **Dashboard**: View your stats and recent activity
4. **Submit**: Upload code snippet from dashboard
5. **Review**: Go to Review Queue, click "Review Now"
6. **Explore**: Browse all snippets with search/filters
7. **Leaderboard**: View top developers and rankings
8. **Data**: Persists in browser localStorage

### Demo Login Credentials (Frontend)
```
Username: alice        | Password: Alice123
Username: bob          | Password: BobPassword1
Username: charlie      | Password: Charlie99
```

---

## 🔐 Security & Validation

### Password Requirements
- Minimum 8 characters
- At least 1 number
- At least 1 capital letter
- Alphanumeric only (no special chars)

### User Validation
- Unique usernames (lowercase)
- Email format validation
- Age: 10-100 years
- Phone: 10 digits US format
- Non-empty fields

---

## 💾 Data Storage

### Backend
- **Serialization**: Java ObjectOutputStream/ObjectInputStream
- **File**: Session file stored locally
- **Format**: Binary (Java serialized objects)

### Frontend
- **Storage**: Browser localStorage
- **Size Limit**: ~5-10MB
- **Format**: JSON strings
- **Data**: Users, snippets, reviews, metadata

---

## 🎨 Customization

### Frontend Colors
Edit CSS variables in `frontend/styles.css`:
```css
:root {
    --primary: #00E5FF;        /* Cyan */
    --secondary: #6D28D9;      /* Purple */
    --accent: #FF006E;         /* Pink */
    --bg-primary: #0D1117;     /* Dark navy */
}
```

### Backend Validation Rules
Modify validation methods in `service/SnippetService.java`:
```java
public User registerUser(String username, String displayName, String password)
```

---

## 🌐 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Firefox | ✅ Full | Full support |
| Safari | ✅ Full | iOS 12+ |
| Edge | ✅ Full | Chromium-based |
| IE 11 | ❌ None | Requires transpilation |

---

## ⚙️ Technical Stack

### Backend
- **Language**: Java 8+
- **Architecture**: MVC pattern
- **Collections**: HashMap, TreeMap, ArrayList, PriorityQueue, ... 
- **Threading**: Background notification thread
- **Serialization**: Java Object Streams
- **File I/O**: FileWriter, FileReader

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Grid, Flexbox, Glassmorphism, Gradients
- **JavaScript**: ES6+, Vanilla (no libraries)
- **APIs**: localStorage, fetch (for future backend calls)

---

## 🚀 Future Enhancements

### Backend
- [ ] Database integration (MySQL, PostgreSQL)
- [ ] REST API with Spring Boot
- [ ] JWT authentication
- [ ] Email notifications
- [ ] Rate limiting
- [ ] Admin dashboard

### Frontend
- [ ] Syntax highlighting (Highlight.js)
- [ ] Real-time collaboration
- [ ] User profiles with following
- [ ] Code version history
- [ ] PDF export for reviews
- [ ] GitHub integration
- [ ] Advanced analytics
- [ ] Pagination for large datasets

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Backend won't compile | Ensure Java 8+ is installed |
| Frontend not loading | Clear browser cache, check console errors |
| Data not persisting | Enable localStorage in browser privacy settings |
| Slow performance | With 1000+ snippets, consider backend migration |
| Styling issues | Force refresh browser (Ctrl+Shift+R) |
| Session file not saving | Ensure write permissions in directory |

---

## 📚 Learning Resources

- **Java Collections**: TreeMap, PriorityQueue documentation
- **Web Design**: CSS Grid & Flexbox guide
- **localStorage API**: MDN Web Docs
- **Serialization**: Java Object Serialization docs

---

## 📄 License

This project is part of the SnapGrade educational platform.

---

## 👨‍💻 Built By
**Full Stack Development** combining robust Java backend with modern web frontend.

---

**Built with ❤️ — Modern code review for modern developers** 🚀
