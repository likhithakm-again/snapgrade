# SnapGrade Frontend - Quick Start Guide

## 🎯 What You're Getting

A complete, production-ready web frontend for the SnapGrade peer code review platform. This is a standalone web application that works immediately with demo data and can be integrated with your Java backend.

## 🚀 Quick Start (2 minutes)

### Option 1: Direct Browser Opening (Easiest)
```
1. Navigate to: snapgrade_clean/frontend/
2. Double-click index.html
3. Browser opens and app is ready!
```

### Option 2: Local Server (Recommended)
```bash
# Navigate to frontend directory
cd snapgrade_clean/frontend

# Run the setup script (on Mac/Linux)
bash run.sh

# Or use Python directly
python -m http.server 8000

# Access at: http://localhost:8000
```

### Option 3: Using Node.js
```bash
# Install http-server globally (one-time)
npm install -g http-server

# Navigate to frontend and run
cd snapgrade_clean/frontend
http-server

# Access at: http://localhost:8080
```

## 📖 User Flow

### First Time Using the App

1. **Landing Page** → Click "Register" tab
2. **Enter Details** → Username and Display Name
3. **Create Account** → You're logged in!
4. **See Demo Data** → Dashboard shows pre-loaded snippets
5. **Explore Features** → Try all sections with demo data

### Demo Credentials (Pre-loaded)
```
Login with any of these:
- alice (Alice Developer)
- bob (Bob Coder)  
- charlie (Charlie Engineer)

Or create your own account!
```

## 🎨 App Sections Overview

### 1️⃣ Dashboard
**What you see:**
- Your personal statistics (submissions, reviews completed)
- Average rating from reviewers
- Recent activity feed
- Notification count

**Actions:**
- Quick links to submit code or review queue
- Click on recent items for details

### 2️⃣ Submit Code
**What you see:**
- Code editor textarea
- Drop-down for language/category
- Description field
- Submit button

**Process:**
1. Choose category (Python, JavaScript, Java, etc.)
2. Write description of what code does
3. Paste code in editor
4. Click "Submit for Review"
5. See it appear in Explore section

### 3️⃣ Review Queue
**What you see:**
- Cards showing snippets waiting for review
- Code preview
- Author name and category
- "Review Now" button

**Process:**
1. Click "Review Now" on any snippet
2. Modal opens showing full code
3. Rate on 3 dimensions (Correctness, Readability, Efficiency)
4. Add constructive feedback
5. Submit review

### 4️⃣ Explore Snippets
**What you see:**
- Grid of all code snippets
- Search bar and category filter
- Each card shows description, author, ratings
- Average star rating

**Actions:**
- Search by code content or description
- Filter by language
- Click "Details" to see reviews
- Click "Review" to submit your feedback

## 💻 Visual Design Elements

### Colors
- **Cyan (#00d4ff)** - Main interactive elements
- **Purple (#7c3aed)** - Secondary accents
- **Dark Navy (#0f1419)** - Main background
- **Green** - Success messages
- **Red** - Error messages
- **Amber** - Warnings

### Typography
- **Headers** - Large, bold, gradient text
- **Body** - Clean, readable sans-serif
- **Code** - Monospace font
- **Labels** - Medium weight, clear hierarchy

### Animations
- Smooth 0.3s transitions
- Hover effects on cards
- Fade-in section changes
- Slide-up modals

## 🖱️ Keyboard Shortcuts (Future Enhancement)

Once integrated with backend:
- `Ctrl+K` / `Cmd+K` - Open search
- `Ctrl+/` / `Cmd+/` - Toggle theme
- `Esc` - Close modals

## 📱 Responsive Design

**Desktop (1024px+)**
- 4 stat cards in a row
- Multi-column grid layouts
- Full navigation menu

**Tablet (768px - 1024px)**
- 2 stat cards in a row
- Adjusted grid columns
- Hamburger menu option ready

**Mobile (< 768px)**
- 1 stat card per row
- Single column layouts
- Touch-friendly buttons
- Optimized spacing

## 🔐 How Data Works

### Current Setup (Demo Mode)
- All data stored in **browser's localStorage**
- Persists between sessions
- No server required
- Demo data auto-loaded on first use

### After Backend Integration
- Switch to API calls to Java backend
- Real database storage
- Real user authentication
- Real persistence

## 🎯 Key Features to Try

1. **Register & Login**
   - Create an account
   - Logout and login again
   - See data persists

2. **Submit Code**
   - Try different categories
   - Include meaningful descriptions
   - See it in Explore section

3. **Review Code**
   - Find snippets by other users
   - Rate on 3 dimensions
   - Leave constructive feedback

4. **Search & Filter**
   - Search for "python" or "function"
   - Filter by category
   - Watch results update in real-time

5. **View Statistics**
   - Dashboard shows your activity
   - Average ratings calculated
   - Notification counter works

## 🛠️ Customization

### Change Colors
Edit `styles.css` top section:
```css
:root {
    --primary: #00d4ff;  /* Change this color */
    --secondary: #7c3aed;
    /* ... more ... */
}
```

### Add More Code Categories
Edit `index.html` in the tag selector:
```html
<option value="rust">Rust</option>
<option value="go">Go</option>
<!-- Add your languages -->
```

### Modify Demo Data
Edit `app.js` → `addDemoData()` function
- Add more demo users
- Add more demo snippets
- Pre-populate with real examples

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Blank page | Check browser console (F12), hard refresh (Ctrl+Shift+R) |
| Data disappears | Browser localStorage cleared - register again |
| Styling broken | Hard refresh, clear cache, check file paths |
| Can't submit code | Ensure code is > 5 characters |
| Can't review own code | Intentionally blocked - review others' code |
| Slow on many snippets | Migrate to backend database |

## 📊 Demo Data Included

**Users:**
- Alice Developer (3 submissions, 1 review)
- Bob Coder (1 submission)
- Charlie Engineer (1 submission, 1 review)

**Snippets:**
- Binary Search (Python) - Has 1 review
- Async Handling (JavaScript) - No reviews
- Bubble Sort (Java) - Has 1 review

**Try:**
- Login as different users
- See different notifications
- Review available snippets
- Watch statistics update

## 🚀 Next Steps

### To Use as Standalone Demo
✅ You're done! Open `index.html` and explore.

### To Connect with Java Backend
1. Read `API-INTEGRATION.md`
2. Create REST endpoints in Java
3. Update `app.js` to use API calls
4. Deploy both together

### To Extend Features
1. Add user profiles
2. Add follower system
3. Add code comments/inline feedback
4. Add achievements/badges
5. Add dark/light theme toggle

## 📚 File Reference

| File | Purpose |
|------|---------|
| `index.html` | HTML structure (1000+ lines) |
| `styles.css` | All styling (1200+ lines) |
| `app.js` | App logic & state management (900+ lines) |
| `README.md` | Detailed documentation |
| `API-INTEGRATION.md` | Backend integration guide |
| `QUICKSTART.md` | This file |

## 🎓 Learning Resources in the Code

The JavaScript code includes:
- **ES6+ Classes** - SnapGradeApp class
- **localStorage API** - Data persistence
- **Event Delegation** - Efficient event handling
- **Array Methods** - map, filter, find, reduce
- **String Methods** - Template literals, includes, trim
- **Object Methods** - entries, values, keys
- **DOM Manipulation** - querySelector, classList, innerHTML
- **Data Structures** - Maps, objects, arrays

Perfect for learning modern JavaScript patterns!

## 🤝 Contributing/Modifying

Feel free to:
- Modify colors and fonts
- Add new code categories
- Improve animations
- Optimize performance
- Translate to other languages
- Add new features

## 📞 Support

**Check these resources:**
1. `README.md` - Features and usage
2. `API-INTEGRATION.md` - Backend integration
3. Browser console (F12) - Error messages
4. Comment in code - Inline documentation

---

**Happy coding! 🚀**

Your SnapGrade frontend is ready to revolutionize peer code reviews!
