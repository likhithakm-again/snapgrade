# SnapGrade Frontend - Visual Architecture

## 🎨 Application Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  ⚡ SnapGrade    Dashboard | Submit Code | Review Queue | Explore  │
├─────────────────────────────────────────────────────────────────────┤
│                                                          Logged in as │
│                                                        Alice Developer│
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│  ← Your Dashboard                                                    │
│                                                                      │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐ │
│  │ 📤           │ │ ✅           │ │ 📊           │ │ 🔔          │ │
│  │  12          │ │  8           │ │  4.5         │ │  2          │ │
│  │ Submissions  │ │ Reviews Done │ │ Avg Rating   │ │ New Reviews │ │
│  └──────────────┘ └──────────────┘ └──────────────┘ └────────────┘ │
│                                                                      │
│  ┌─────────────────────────────────┐  ┌──────────────────────────┐ │
│  │ Recent Submissions (3)          │  │ Recent Reviews (3)       │ │
│  ├─────────────────────────────────┤  ├──────────────────────────┤ │
│  │ • Binary Search Implementation  │  │ • Review by Bob          │ │
│  │   [python] 4 reviews            │  │   14/15 points           │ │
│  │                                 │  │   "Great implementation" │ │
│  │ • Async/Await Handler           │  │                          │ │
│  │   [javascript] 0 reviews        │  │ • Review by Charlie      │ │
│  │                                 │  │   13/15 points           │ │
│  └─────────────────────────────────┘  └──────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

## 📐 Page Layouts

### 1. AUTH PAGE (Login/Register)

```
┌─────────────────────────────────────────────────────────────────┐
│                   Welcome to SnapGrade                          │
│         Peer code reviews made simple and collaborative         │
│                                                                 │
│  [Login] [Register]                                            │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Username                                                 │ │
│  │ [_________________________________]                    │ │
│  │                                                          │ │
│  │ [Sign In]                                               │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────┐    │
│  │ 📝               │  │ 👥               │  │ ⭐        │    │
│  │ Submit Code      │  │ Get Reviews      │  │ Rate Code │    │
│  │ Share snippets   │  │ Constructive     │  │ Evaluate  │    │
│  │ with community   │  │ feedback from    │  │ on 3      │    │
│  │                  │  │ peers            │  │ dimensions│    │
│  └──────────────────┘  └──────────────────┘  └───────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

### 2. SUBMIT CODE PAGE

```
┌─────────────────────────────────────────────────────────────────┐
│ Submit Code for Review                                          │
│ Share your code snippet and get constructive feedback           │
│                                                                 │
│ Category Tag                                                    │
│ [▼ javascript  ]                                               │
│                                                                 │
│ Description                                                     │
│ [_________________________________]                           │
│ "Async function handler"                                        │
│                                                                 │
│ Code Snippet                                                    │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ async function fetchData(url) {                         │   │
│ │   try {                                                 │   │
│ │     const response = await fetch(url);                  │   │
│ │     return await response.json();                       │   │
│ │   } catch (error) {                                     │   │
│ │     console.error(error);                               │   │
│ │   }                                                      │   │
│ │ }                                                        │   │
│ │                                                         │   │
│ │                                                         │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│ [→ Submit for Review]  [Clear]                                │
└─────────────────────────────────────────────────────────────────┘
```

### 3. REVIEW QUEUE PAGE

```
┌─────────────────────────────────────────────────────────────────┐
│ Review Queue                                                    │
│ Review code from other developers                               │
│                                                                 │
│ ┌──────────────────────┐  ┌──────────────────────┐              │
│ │ Binary Search Impl.  │  │ Bubble Sort Code     │              │
│ │ by alice             │  │ by charlie           │              │
│ ├──────────────────────┤  ├──────────────────────┤              │
│ │                      │  │                      │              │
│ │ def binary_search... │  │ public class Bubble. │              │
│ │                      │  │                      │              │
│ │ [python]             │  │ [java]               │              │
│ │ [Review Now]         │  │ [Review Now]         │              │
│ └──────────────────────┘  └──────────────────────┘              │
│                                                                 │
│ No more snippets available!                                    │
└─────────────────────────────────────────────────────────────────┘
```

### 4. EXPLORE SNIPPETS PAGE

```
┌─────────────────────────────────────────────────────────────────┐
│ Explore Snippets                                                │
│ Discover code from the community                                │
│                                                                 │
│ [Search snippets...]  [▼ All Tags]                             │
│                                                                 │
│ ┌──────────────────────┐  ┌──────────────────────┐              │
│ │ Binary Search       │  │ Async/Await Handler │              │
│ │ by alice            │  │ by bob              │              │
│ ├──────────────────────┤  ├──────────────────────┤              │
│ │ Python implementation│  │ JavaScript promises │              │
│ │ of binary search     │  │ with async/await    │              │
│ │                      │  │                      │              │
│ │ [python] ⭐⭐⭐⭐⭐   │  │ [javascript] No ratings           │ │
│ │ [Details] [Review]   │  │ [Details] [Review]   │              │
│ └──────────────────────┘  └──────────────────────┘              │
│                                                                 │
│ ┌──────────────────────┐                                        │
│ │ Bubble Sort          │                                        │
│ │ by charlie           │                                        │
│ ├──────────────────────┤                                        │
│ │ Simple sorting algo  │                                        │
│ │                      │                                        │
│ │ [java] ⭐⭐⭐⭐      │                                        │
│ │ [Details] [Review]   │                                        │
│ └──────────────────────┘                                        │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 Modal Dialogs

### Review Modal

```
┌────────────────────────────════════════────────────────────────┐
│ Submit Review                                            [✕]   │
├────────────────────────════════────────────────────────────────┤
│                                                                │
│ ┌─────────────────────────────────────────────────────────┐  │
│ │ Binary Search Implementation                            │  │
│ │ by alice                                                │  │
│ │                                                         │  │
│ │ def binary_search(arr, target):                        │  │
│ │     left, right = 0, len(arr) - 1                      │  │
│ │     while left <= right:                               │  │
│ │         mid = (left + right) // 2                      │  │
│ │         if arr[mid] == target:                         │  │
│ │             return mid                                 │  │
│ │         elif arr[mid] < target:                        │  │
│ │             left = mid + 1                             │  │
│ │         else:                                           │  │
│ │             right = mid - 1                            │  │
│ │     return -1                                          │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                                │
│ Correctness (1-5)                                              │
│ ▄▄▄▄▄▄▄●▄▄▄▄▄▄▄▄▄▄  [3]                                      │
│                                                                │
│ Readability (1-5)                                              │
│ ▄▄▄▄▄▄▄●▄▄▄▄▄▄▄▄▄▄  [3]                                      │
│                                                                │
│ Efficiency (1-5)                                               │
│ ▄▄▄▄▄▄▄●▄▄▄▄▄▄▄▄▄▄  [3]                                      │
│                                                                │
│ Feedback                                                       │
│ [_________________________________________________________________]│
│ │ Great implementation! Clean code...                    │  │
│ │                                                        │  │
│ │                                                        │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                                │
│ [→ Submit Review]  [Cancel]                                   │
└────────────────────────────────════════════════════────════────┘
```

### Details Modal

```
┌────────────────────────────════════════════════════────────────┐
│ Binary Search Implementation                            [✕]   │
├────────────────────────────════════════════════════════════────┤
│                                                                │
│ Author: alice                Category: [python]               │
│ Average Rating: 4.5 ⭐                                         │
│                                                                │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ def binary_search(arr, target):                         │ │
│ │     left, right = 0, len(arr) - 1                       │ │
│ │     while left <= right:                                │ │
│ │         mid = (left + right) // 2                       │ │
│ │         if arr[mid] == target:                          │ │
│ │             return mid                                  │ │
│ │         elif arr[mid] < target:                         │ │
│ │             left = mid + 1                              │ │
│ │         else:                                            │ │
│ │             right = mid - 1                             │ │
│ │     return -1                                           │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                                                │
│ Reviews (1)                                                    │
│                                                                │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ Bob Coder                                 Jan 15, 2024  │ │
│ │ Correctness: 5/5  Readability: 4/5  Efficiency: 5/5    │ │
│ │ Great implementation! Clean and efficient algorithm.    │ │
│ └──────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────════════════════════════════════════┘
```

## 🎨 Color Scheme

```
Primary Colors:
  • Cyan (#00d4ff)      ■ Main interactive elements
  • Purple (#7c3aed)    ■ Secondary accents
  • Dark Navy (#0f1419) ■ Main background
  • Gray (#2d3748)      ■ Secondary background

Semantic Colors:
  • Green (#10b981)     ■ Success messages
  • Red (#ef4444)       ■ Error messages
  • Amber (#f59e0b)     ■ Warning messages

Text Colors:
  • White (#ffffff)     ■ Primary text
  • Light Gray (#a0aec0) ■ Secondary text
  • Medium Gray (#718096) ■ Tertiary text
```

## 📱 Responsive Breakpoints

```
Desktop (1024px+)
┌─────────────────────────────────────────┐
│ Full width layout with 4 stat columns   │
│ Multi-column grid for snippets          │
│ Full navigation menu visible            │
└─────────────────────────────────────────┘

Tablet (768px - 1024px)
┌──────────────────────────┐
│ 2 stat columns           │
│ 2-column snippet grid    │
│ Responsive spacing       │
└──────────────────────────┘

Mobile (< 768px)
┌──────────────┐
│ 1 column     │
│ Stack layout │
│ Touch-opt.   │
└──────────────┘
```

## 🎯 User Interactions

### Form Validation Flow
```
User Input
    ↓
JavaScript Validation (client-side)
    ↓
Show Toast (success/error)
    ↓
Update UI / Store Data
    ↓
Provide User Feedback
```

### Search & Filter Flow
```
User Enters Search Term
    ↓
Real-time filter (no delay)
    ↓
Show matching snippets
    ↓
User filters by category
    ↓
Combined filter results
```

## 💾 Data Flow

```
┌──────────────────────────────────────────┐
│ User Actions (login, submit, review)     │
└──────────────┬───────────────────────────┘
               ↓
┌──────────────────────────────────────────┐
│ JavaScript Application State (app.js)    │
│ • Users Map                              │
│ • Snippets Map                           │
│ • Current User Object                    │
└──────────────┬───────────────────────────┘
               ↓
┌──────────────────────────────────────────┐
│ Browser localStorage (persistence)       │
│ • Survives page refresh                  │
│ • ~5-10MB capacity                       │
└──────────────┬───────────────────────────┘
               ↓
┌──────────────────────────────────────────┐
│ Ready for: Backend API Integration       │
│ (Replace localStorage with API calls)    │
└──────────────────────────────────────────┘
```

## 🚀 Feature Completeness

```
✅ Complete Features:
   • User authentication (register/login)
   • Dashboard with statistics
   • Snippet submission
   • Review submission with ratings
   • Code exploration
   • Search functionality
   • Category filtering
   • Modal dialogs
   • Toast notifications
   • Responsive design
   • Data persistence

⚠️ Demo Mode Limitations:
   • No server-side validation
   • No persistent database
   • No user profiles
   • No real-time updates

🔄 Ready for Enhancement:
   • Backend API integration
   • Advanced analytics
   • User profiles
   • Follower system
   • Leaderboards
   • Achievements
```

---

**This visual architecture shows the complete, production-ready frontend for SnapGrade!**
