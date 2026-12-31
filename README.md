# 💰 TrackMyMoney – Smart Expense Tracker with SmartSpend AI

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Python](https://img.shields.io/badge/Python-Flask%20%2B%20Scikit--Learn-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://scikit-learn.org/)
[![Ollama](https://img.shields.io/badge/AI-Ollama%20LLM-000000?style=for-the-badge)](https://ollama.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**TrackMyMoney** is a full-stack MERN personal finance management application enhanced with **Machine Learning-based automatic expense categorization** and **SmartSpend AI**, an intelligent financial assistant powered by local LLMs via Ollama.

It solves the common problem of manual, tedious expense tracking and fragmented financial visibility by combining intuitive expense, budget, savings goal, and custom group management with automated category prediction and conversational financial coaching grounded in the user's real MongoDB data.

---

## 📑 Table of Contents

1. [Project Preview](#-project-preview)
2. [Key Features](#-key-features)
3. [Technology Stack](#-technology-stack)
4. [System Architecture](#-system-architecture)
5. [Project Directory Structure](#-project-directory-structure)
6. [Installation and Setup](#-installation-and-setup)
7. [Environment Variables](#-environment-variables)
8. [API Documentation](#-api-documentation)
9. [Database Design](#-database-design)
10. [SmartSpend AI](#-smartspend-ai)
11. [Machine Learning Integration](#-machine-learning-integration)
12. [Application Workflow](#-application-workflow)
13. [Screenshots and Demo](#-screenshots-and-demo)
14. [Future Improvements](#-future-improvements)
15. [Contribution Guidelines](#-contribution-guidelines)
16. [License](#-license)
17. [Author](#-author)

---

## 🖼️ Project Preview

![TrackMyMoney Banner](screenshots/landing-page.jpg)

---

## ✨ Key Features

- 🔐 **Secure Authentication & Account Recovery**: JWT-based authentication with HTTP-only cookies, password hashing (`bcryptjs`), and OTP-based password reset via email (`nodemailer`).
- 💸 **Expense Management (CRUD)**: Add, view, update, and delete expenses with amount, category, sub-category, date, payment method, and optional custom group association.
- 🤖 **AI-Powered Expense Categorization**: Automatically predicts the expense category from the sub-category description using a trained Scikit-Learn (`LogisticRegression` + `TfidfVectorizer`) Flask microservice when a category is not provided.
- 📊 **Budget Creation & Tracking**: Set monthly budgets, view budget vs. expense comparisons, and filter by month, year, or custom date ranges.
- 🎯 **Savings & Goal Management**: Track savings reports and manage financial goals (`ACTIVE` / `COMPLETED`) with target amounts and descriptions.
- 👥 **Custom Expense Groups**: Create, update, archive/restore, and delete custom expense groups (e.g., trips, events, shared projects) with dedicated group summaries.
- 📈 **Financial Analytics & Insights**: Interactive charts (`Recharts`, `@mui/x-charts`) and year-over-year/month-over-month spending trend insights.
- 🧠 **SmartSpend AI Financial Assistant**: Conversational AI chatbot powered by Ollama that parses user intent, retrieves real-time MongoDB financial data, and provides personalized spending analysis, comparisons, top-category breakdowns, and saving advice.
- 👤 **User Profile Management**: View profile details and upload or delete profile images (`multer`).
- 🌗 **Dark & Light Theme**: Persistent theme switching stored in `localStorage`.

---

## 🛠️ Technology Stack

| Category | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | React 19, Vite 7, React Router DOM v7, Tailwind CSS v4, Axios, Framer Motion, GSAP, Lucide React, React Icons, Recharts, `@mui/x-charts`, `@mui/x-date-pickers-pro`, React Hook Form, Zod, React Markdown |
| **Backend** | Node.js, Express.js v5, Mongoose v9, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, `cors`, `dotenv`, `express-validator`, `multer`, `nodemailer`, `pdfkit`, `chartjs-node-canvas` |
| **Database** | MongoDB |
| **AI / LLM** | Ollama (Local LLM inference via `OLLAMA_URL` & `OLLAMA_MODEL`), `@google/genai`, `groq-sdk` (installed in backend dependencies) |
| **Machine Learning** | Python, Flask, Flask-CORS, Scikit-Learn (`LogisticRegression`, `TfidfVectorizer`, `LabelEncoder`), Pandas, Joblib |

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    User["👤 User (Browser)"] -->|HTTP / React UI| Frontend["⚛️ React + Vite Frontend\n(localhost:5173)"]
    Frontend -->|REST API + Cookies| Backend["🟢 Express.js Backend\n(localhost:3000)"]
    Backend -->|Mongoose ODM| MongoDB[("🍃 MongoDB\n(Account, Expense, Budget, Group, Goal)")]
    Backend -->|POST /predict\nAuto-Categorization| ML["🐍 Flask ML Service\n(127.0.0.1:5000)"]
    Backend -->|Intent Parsing &\nResponse Generation| Ollama["🧠 Ollama LLM\n(SmartSpend AI)"]
    Backend -->|OTP Emails| SMTP["📧 Nodemailer SMTP"]
```

### Request Flows
1. **Authentication Flow**: Users register/sign in via `/api/account/*`. The Express backend hashes passwords with `bcryptjs`, issues a JWT, and validates protected routes via `authMiddleware.js`.
2. **ML Categorization Flow**: When creating an expense without a category, `expenseService.js` sends the `subCategory` text to the Flask ML service (`http://127.0.0.1:5000/predict`), which vectorizes it with TF-IDF and predicts the category.
3. **SmartSpend AI Flow**: `POST /api/chatbot/chat` passes the user's message to `chatbotParser.js` (Ollama structured JSON output) → queries MongoDB via `chatbotFinance.js` → generates a grounded coaching response via `chatbotAI.js`.

---

## 📂 Project Directory Structure

```text
TrackMyMoney/
├── BackEnd/
│   ├── app.js                      # Express app entry point, middleware, route mounting, MongoDB connection
│   ├── package.json                # Backend dependencies and start script
│   ├── Controller/                 # Route handlers (Account, Expense, Budget, Profile, Saving, Goal, Chatbot, CustomGroup, Insight)
│   ├── Middleware/                 # Auth protection (authMiddleware.js) and file upload (upload.js)
│   ├── Models/                     # Mongoose schemas (account.js, expense.js, Budget.js, customGroup.js, Goal.js)
│   ├── Routers/                    # Express routers for all API modules
│   ├── Services/                   # Business logic (expenseService.js, chatbotParser.js, chatbotFinance.js, chatbotAI.js)
│   ├── Utils/                      # Helper utilities
│   └── uploads/                    # Uploaded user profile images
├── FrontEnd/
│   ├── package.json                # Frontend dependencies and Vite scripts
│   ├── public/                     # Static public assets
│   └── src/
│       ├── App.jsx                 # Router configuration, theme initialization, protected routes
│       ├── MainLayout.jsx          # Main authenticated app layout
│       ├── Authlayout.jsx          # Authentication pages layout
│       ├── ProtectedRoute.jsx      # Route guard component
│       ├── Context/                # React Context API (CommonContext)
│       └── Components/             # Feature pages (AuthPage, DashBoardPage, ExpensePage, BudgetPage, SavingPage, GroupingPage, MyProfilePage)
└── ML/
    ├── app.py                      # Flask API exposing POST /predict
    ├── train_model.py              # Model training script (TF-IDF + Logistic Regression)
    ├── Cleaned_Expense_Dataset.csv # Training dataset
    ├── expense_classifier.pkl      # Serialized LogisticRegression model
    ├── tfidf_vectorizer.pkl        # Serialized TF-IDF vectorizer
    ├── label_encoder.pkl           # Serialized LabelEncoder
    └── requirements.txt            # Python dependencies file
```

---

## 🚀 Installation and Setup

### 1. Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (local instance or MongoDB Atlas)
- **Python** (v3.9+ recommended) and **pip**
- **Ollama** (installed and running locally for SmartSpend AI)

### 2. Clone the Repository
```bash
git clone https://github.com/KrunalSolanki2006/TrackMyMoney.git
cd TrackMyMoney
```

### 3. Install Backend Dependencies
```bash
cd BackEnd
npm install
```

### 4. Install Frontend Dependencies
```bash
cd ../FrontEnd
npm install
```

### 5. Set Up the ML Service (Python / Flask)
```bash
cd ../ML
pip install flask flask-cors joblib scikit-learn pandas
```
*(Optional)* Retrain the model if needed:
```bash
python train_model.py
```

### 6. Configure Environment Variables
Create a `.env` file inside `BackEnd/` using the template in the [Environment Variables](#-environment-variables) section.

### 7. Start the Services

**Start MongoDB** (if running locally) and **Ollama** (pull your chosen model, e.g., `ollama pull llama3`).

**Terminal 1 – Start ML Service (Port 5000):**
```bash
cd ML
python app.py
```

**Terminal 2 – Start Backend Server (Port 3000):**
```bash
cd BackEnd
npm start
```

**Terminal 3 – Start Frontend Dev Server (Port 5173):**
```bash
cd FrontEnd
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🔐 Environment Variables

Create `BackEnd/.env` with the following variables (do **not** commit actual secrets):

```env
# Server & Environment
NODE_ENV=development

# MongoDB Connection
DB_PATH=mongodb://localhost:27017/trackmymoney

# JWT Authentication
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Email Service (Nodemailer for OTP)
EMAIL=your_email@example.com
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password

# SmartSpend AI (Ollama)
OLLAMA_URL=http://localhost:11434/api/chat
OLLAMA_MODEL=llama3
```

> **Note:** `FrontEnd/src` does not currently use `import.meta.env` variables; it communicates with the backend at `http://localhost:3000`.

---

## 📡 API Documentation

All protected routes require a valid JWT token (handled via HTTP-only cookies).

### Authentication (`/api/account`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/account/signup` | Register a new user account | No |
| `POST` | `/api/account/signin` | Sign in and receive JWT cookie | No |
| `POST` | `/api/account/logout` | Clear auth cookie and log out | No |
| `POST` | `/api/account/sendOTP` | Send password reset OTP via email | No |
| `POST` | `/api/account/verifyOTP` | Verify password reset OTP | No |
| `POST` | `/api/account/resetPassword` | Reset account password | No |
| `GET` | `/api/account/status` | Check current authentication status | Yes |

### Expenses (`/api/expense`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/expense/:startYear/:startMonth` | Get expenses for a specific month | Yes |
| `GET` | `/api/expense/range/:startDate/:endDate` | Get expenses within a custom date range | Yes |
| `POST` | `/api/expense/selectedMonth` | Get expenses for selected month payload | Yes |
| `GET` | `/api/expense/:startYear` | Get yearly expense data | Yes |
| `POST` | `/api/expense/` | Add a new expense (auto-categorizes via ML if `category` is omitted) | Yes |
| `PUT` | `/api/expense/:id` | Update an existing expense | Yes |
| `DELETE` | `/api/expense/:id` | Delete an expense | Yes |
| `POST` | `/api/expense/insights` | Generate expense & budget trend insights | Yes |

### Budgets (`/api/budget`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/budget/:startYear/:startMonth` | Get budget for a specific month | Yes |
| `GET` | `/api/budget/range/:startDate/:endDate` | Get budgets within a custom date range | Yes |
| `POST` | `/api/budget/selectedMonth` | Get budget for selected month payload | Yes |
| `POST` | `/api/budget/` | Create a new budget | Yes |
| `PUT` | `/api/budget/:id` | Update an existing budget | Yes |

### Custom Groups (`/api/custom-groups`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/custom-groups/` | Create a new custom expense group | Yes |
| `GET` | `/api/custom-groups/` | List groups (`?status=active`, `archived`, or `all`) | Yes |
| `GET` | `/api/custom-groups/summary` | Get custom groups dashboard summary | Yes |
| `GET` | `/api/custom-groups/:id` | Get a single custom group by ID | Yes |
| `PUT` | `/api/custom-groups/:id` | Update group name/description | Yes |
| `PATCH` | `/api/custom-groups/:id/status` | Archive or restore a custom group | Yes |
| `DELETE` | `/api/custom-groups/:id` | Delete a custom group | Yes |

### Savings & Goals (`/api/savingData`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/savingData/` | Get user savings report | Yes |
| `GET` | `/api/savingData/AllGoalData` | Get all savings goals | Yes |
| `POST` | `/api/savingData/` | Create a new savings goal | Yes |
| `PUT` | `/api/savingData/:id` | Update a savings goal | Yes |
| `DELETE` | `/api/savingData/:id` | Delete a savings goal | Yes |

### Profile (`/api/profile`) & SmartSpend AI (`/api/chatbot`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/profile/MyProfile` | Get authenticated user's profile | Yes |
| `POST` | `/api/profile/upload-profile` | Upload profile image (`multipart/form-data`, field: `profileImage`) | Yes |
| `DELETE` | `/api/profile/delete-profile-image` | Delete user's profile image | Yes |
| `POST` | `/api/chatbot/chat` | Send a message to SmartSpend AI (`{ "message": "..." }`) | Yes |

---

## 🗄️ Database Design

TrackMyMoney uses **MongoDB** with **Mongoose** schemas:

```mermaid
erDiagram
    AccountData ||--o{ ExpenseData : "owns"
    AccountData ||--o{ BudgetData : "sets"
    AccountData ||--o{ CustomGroup : "creates"
    AccountData ||--o{ Goaldata : "tracks"
    CustomGroup ||--o{ ExpenseData : "groups (optional)"

    AccountData {
        ObjectId _id
        String name
        String email
        String password
        String profileImage
        String resetOtp
        Date resetOtpExpiry
    }

    ExpenseData {
        ObjectId _id
        Number amount
        String category
        String subCategory
        Date date
        String paymentMethod
        ObjectId userId
        ObjectId groupId
    }

    BudgetData {
        ObjectId _id
        Number amount
        String mode
        Date date
        ObjectId userId
    }

    CustomGroup {
        ObjectId _id
        ObjectId userId
        String name
        String description
        String status
    }

    Goaldata {
        ObjectId _id
        ObjectId userId
        String goalName
        String description
        Number targetAmount
        String status
    }
```

---

## 🧠 SmartSpend AI

**SmartSpend AI** is an integrated conversational financial assistant built into the backend (`BackEnd/Controller/chatbotController.js` and `BackEnd/Services/chatbot*.js`) using **Ollama**.

### How It Works
1. **Intent & Period Parsing (`chatbotParser.js`)**: Uses Ollama with a strict JSON schema to classify incoming messages (max 500 characters) into:
   - `basic`: Greetings, identity, capabilities, thanks.
   - `financial`: `analysis`, `comparison`, or `top_categories` (extracting up to 6 time periods and whether the user `wantsAdvice`).
   - `outside`: Non-financial queries, which are politely declined.
2. **Data Retrieval (`chatbotFinance.js`)**: Fetches the authenticated user's actual `ExpenseData` and `BudgetData` from MongoDB for the requested months/years.
3. **Response Generation (`chatbotAI.js`)**: Prompts Ollama with the retrieved financial data so the AI coach provides accurate, data-grounded insights without fabricating personal numbers.

---

## 🤖 Machine Learning Integration

TrackMyMoney includes a Python/Flask microservice (`ML/app.py`) for **automatic expense categorization**:

- **Model**: `LogisticRegression(max_iter=5000)` trained on `Cleaned_Expense_Dataset.csv` (`ML/train_model.py`).
- **Feature Extraction**: `TfidfVectorizer` with `ngram_range=(1, 2)`, `min_df=2`, `max_df=0.95`, and `sublinear_tf=True` applied to lowercase expense descriptions.
- **Backend Integration**: In `BackEnd/Services/expenseService.js`, if a user submits an expense without specifying a `category`, the backend sends `{ "description": subCategory }` to `POST http://127.0.0.1:5000/predict` and automatically assigns the predicted category.

---

## 🔄 Application Workflow

1. **Register / Sign In**: Create an account or log in via `/SignIn` (with OTP password recovery available at `/forgetPassword`).
2. **Dashboard Overview**: View financial summaries, charts, and spending insights on `/Dashboard`.
3. **Add & Manage Expenses**: Log expenses on `/Expense`; leave the category blank to let the ML model auto-categorize it.
4. **Set Budgets & Goals**: Configure monthly budgets on `/Budgets` and track savings goals on `/Saving`.
5. **Organize with Custom Groups**: Group related expenses (e.g., trips or events) on `/custom-groups`.
6. **Chat with SmartSpend AI**: Ask natural-language questions about your monthly spending, top categories, or budget comparisons.

---

## 📸 Screenshots and Demo

| Dashboard | Expense Management |
| :---: | :---: |
| ![Dashboard](screenshots/dashboard.png) | ![Expense Management](screenshots/expenses.png) |

| Budget Management | Custom Groups |
| :---: | :---: |
| ![Budget Management](screenshots/budgets.png) | ![Custom Groups](screenshots/custom-groups.png) |

| Savings & Goals | My Profile |
| :---: | :---: |
| ![Savings & Goals](screenshots/savings.png) | ![My Profile](screenshots/my-profile.jpg) |

| Landing Page | |
| :---: | :---: |
| ![Landing Page](screenshots/landing-page.jpg) | |

---

## 🚀 Future Improvements

- [ ] Add automated unit and integration tests for backend controllers and frontend components.
- [ ] Populate `ML/requirements.txt` with pinned Python package versions.
- [ ] Move hardcoded frontend API base URLs to `VITE_API_URL` in `.env` for easier cloud deployment.
- [ ] Add recurring expense scheduling and automated monthly PDF report exports.

---

## 🤝 Contribution Guidelines

Contributions are welcome! To contribute:
1. **Fork** the repository.
2. **Clone** your fork: `git clone https://github.com/your-username/TrackMyMoney.git`
3. **Create a branch**: `git checkout -b feature/your-feature-name`
4. **Commit your changes**: `git commit -m "Add your feature"`
5. **Push** to your branch: `git push origin feature/your-feature-name`
6. Open a **Pull Request**.

---

## 📄 License

This project currently has **no specified license** (no `LICENSE` file is present in the repository).

---

## 👨‍💻 Author

**Krunal Solanki**

- GitHub: [https://github.com/KrunalSolanki2006](https://github.com/KrunalSolanki2006)
- LinkedIn: [https://www.linkedin.com/in/krunal-solanki-825744317/](https://www.linkedin.com/in/krunal-solanki-825744317/)
- Codeforces: [https://codeforces.com/profile/krunal_2006](https://codeforces.com/profile/krunal_2006)
- LeetCode: [https://leetcode.com/u/Krunal__2006/](https://leetcode.com/u/Krunal__2006/)
