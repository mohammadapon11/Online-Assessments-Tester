# Online Assessment Platform

A modern online assessment platform built with Next.js, featuring role-based authentication for employers and candidates, exam management, and anti-cheating features.

---

## 🌐 Live Demo

**Live Link:** https://online-assessments-tester.vercel.app/login

---

## 📹 Video Recording

**Recorded Link:** https://drive.google.com/file/d/1SGqdbHBsiIum4TuXSsiHoJ0Zty0ll2oU/view?usp=drivesdk

---

## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand (with localStorage persistence)
- **Form Handling:** React Hook Form + Zod (validation)
- **UI Components:** Shadcn UI
- **Icons:** Lucide React

---

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd Online-Assessments-Tester

# Install dependencies
npm install

# Start development server
npm run dev
```

### Access the Application

Open your browser and navigate to: `http://localhost:3000`

---

## 🔐 Authentication System

The platform uses a third-party API integration pattern for authentication.

### How It Works

1. **API Layer:** Authentication requests are handled through `/src/lib/api/auth.ts`
2. **Mock API:** Currently uses a mock API with simulated delay (800ms)
3. **Real API Integration:** To connect to a real backend, simply update the API functions in `auth.ts`

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Employer | employer@example.com | password |
| Candidate | candidate@example.com | password |

### Key Features
- Role-based login (Employer vs Candidate)
- Persistent authentication using Zustand + localStorage
- Automatic redirect to appropriate dashboard after login
- Protected routes requiring authentication

---

## 👨‍💼 Employer Features

### 1. Employer Dashboard
- View all created tests
- Search functionality for tests
- Create new test button

### 2. Create Test Wizard
A multi-step form with validation:

- **Step 1 - Basic Information:**
  - Test Title (required)
  - Total Candidates (required)
  - Total Slots (required)
  - Total Question Set (required)
  - Question Type (required)
  - Start Time (required)
  - End Time (required)
  - Duration (optional)

- **Step 2 - Questions:**
  - Add/Edit/Delete questions
  - Support for MCQ (radio), Checkbox, and Text questions

### 3. Profile & Logout
- Profile section in header
- Click to open dropdown
- Logout button clears session and redirects to login

---

## 👩‍🎓 Candidate Features

### 1. Candidate Dashboard
- View available exams
- Search exams by title
- Start exam button for each test

### 2. Exam Interface
When a candidate starts an exam:

- **Question Navigation:**
  - Question tabs displayed at the top
  - Yellow tab = answered question
  - Purple tab = current question
  - Click any tab to jump to that question

- **Question Types:**
  - Radio buttons (single choice)
  - Checkboxes (multiple choice)
  - Text area (descriptive answer)

- **Timer:**
  - Countdown timer displayed at top
  - Format: "MM:SS left"

- **Navigation:**
  - "Skip this Question" - move to next without saving
  - "Save & Continue" - save answer and move to next
  - "Submit Exam" - on last question

### 3. Success Page
- Displayed after successful exam submission
- Auto-redirect to dashboard after 5 seconds

---

## ⚠️ Anti-Cheating Features

### 1. Tab Switch Detection
- If candidate switches away from exam tab
- Warning modal appears: "Tab Switch Detected!"
- Message warns that this may be recorded as a violation
- "I Understand" button closes the modal

### 2. Timeout Auto-Submit
- When exam timer reaches 0:
  - "Time's Up!" modal appears
  - Auto-submits after 3 seconds
  - Candidate is redirected to success page
- Timer: 30 minutes (1800 seconds) for demo exams

---

## 🎨 UI/UX Features

### Consistent Layout
- **AppHeader:** Unified header with logo, title, and profile dropdown across all pages
- **AppFooter:** Consistent footer with helpline info
- Both components managed at layout level for consistency

### Responsive Design
- Mobile-friendly layouts
- Works on all screen sizes

### Hydration Safety
- Uses `useSyncExternalStore` pattern
- Prevents server/client HTML mismatch errors
- Smooth rendering on all pages

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── login/              # Login page
│   ├── candidate/           # Candidate pages
│   │   ├── dashboard/      # Candidate dashboard
│   │   └── exam/[id]/      # Exam taking interface
│   ├── employer/           # Employer pages
│   │   ├── dashboard/      # Employer dashboard
│   │   └── create-test/   # Test creation wizard
│   └── layout.tsx          # Root layout
├── components/             # Reusable components
│   ├── AppHeader.tsx      # Header with logout
│   ├── AppFooter.tsx      # Footer
│   ├── LoginForm.tsx      # Login form
│   └── TestCard.tsx       # Test display card
├── lib/                    # Core utilities
│   ├── api/               # API integration
│   │   └── auth.ts        # Authentication API
│   ├── store.ts           # Zustand state management
│   └── utils.ts           # Helper functions
└── styles/                # Global styles
```

---

## 🔧 API Integration Details

### Current Implementation
The authentication system uses a mock API pattern that's ready for real backend integration.

### To Connect Real API

1. **Update auth.ts** in `/src/lib/api/auth.ts`:
```typescript
export async function loginAPI(credentials) {
  // Replace mock delay with real API call
  const response = await fetch('YOUR_API_URL/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  return response.json();
}
```

2. The API returns a user object with:
   - `id`: User identifier
   - `email`: User email
   - `name`: User name
   - `role`: "employer" or "candidate"
   - `refId`: Reference ID

3. The frontend handles the response and routes accordingly

### Token-Based Auth Ready
The API structure supports JWT tokens for future enhancement.

---

## 📝 Features Summary

### Employer Side
- ✅ Login/Logout
- ✅ Dashboard with test listing
- ✅ Create Test wizard with validation
- ✅ View test details

### Candidate Side
- ✅ Login/Logout
- ✅ Dashboard with available exams
- ✅ Take exam with multiple question types
- ✅ Question navigation tabs
- ✅ Timer countdown
- ✅ Submit exam
- ✅ Success page with auto-redirect

### Anti-Cheating
- ✅ Tab switch detection with warning
- ✅ Timeout auto-submit with modal
- ✅ 30-minute exam timer

### Technical
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ Form validation with Zod
- ✅ API integration pattern
- ✅ Persistent state management
- ✅ Responsive design

---

## 📄 License

This project is for demonstration purposes.

---

Additional Questions
MCP Integration
Have you worked with any MCP (Model Context Protocol)?
No, I haven't used MCP in any production project yet.
If no:
In this project, MCP could be very useful. For example:

Using Figma MCP to generate accurate React + Tailwind components directly from the design.
Using Supabase MCP to handle database schema and queries more efficiently.

It would help AI tools understand the project context better and speed up development.
AI Tools for Development
I mainly used Claude (Claude Code) for this project.
I also used Cursor for editing and GitHub Copilot for quick code suggestions.
Claude helped me generate clean components and complex logic quickly. This combination made development significantly faster while keeping the code quality high.
Offline Mode
If a candidate loses internet during the exam, I would:

Save their answers, current question, and timer state in localStorage.
Keep the timer running on the client side.
Auto-save progress regularly.
Show a clear message that they are offline and their progress is saved locally.
Sync all data to the server automatically once the internet returns.

This way, the candidate can continue the exam without losing progress
