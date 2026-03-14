<div align="center">

# 🧠 Smart Code Complexity Analyzer

**A developer-focused algorithm analysis platform that detects time complexity, visualizes algorithm behavior, and suggests optimized solutions.**

<br/>

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen)](https://github.com/)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Usage](#-usage)
- [Example Output](#-example-output)
- [Validation Test Suite](#-validation-test-suite)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [Author](#-author)
- [License](#-license)

---

## 📖 Overview

**Smart Code Complexity Analyzer** is a full-stack developer tool that performs static analysis on source code to estimate algorithm time complexity, detect inefficient patterns, and recommend optimized implementations.

The system parses code using Abstract Syntax Trees (for JavaScript) and regex-based pattern engines (for Python, Java, and C++) to identify:

- **Loop structures** — single, nested, and triple-nested iterations
- **Recursion patterns** — self-calling functions and exponential growth paths
- **Algorithm complexity class** — mapped to standard Big-O notation

| Complexity | Classification |
|:---:|:---|
| `O(1)` | Constant — fixed-time operations |
| `O(log n)` | Logarithmic — binary search patterns |
| `O(n)` | Linear — single loop traversal |
| `O(n log n)` | Linearithmic — divide-and-conquer patterns |
| `O(n²)` | Quadratic — nested loop comparisons |
| `O(n³)` | Cubic — triple-nested iterations |
| `O(2^n)` | Exponential — uncached recursive calls |

---

## ✨ Features

<table>
<tr>
<td>

**🔍 Multi-Language Analysis**
- JavaScript (Babel AST)
- Python (Regex parser)
- Java (Regex parser)
- C++ (Regex parser)

**📊 Complexity Detection**
- Big-O time complexity estimation
- Loop count and nesting depth
- Recursion detection

**⚡ Optimization Engine**
- Pattern-based rule matching
- Suggested refactors with improved O notation
- Before/after code examples

</td>
<td>

**📈 Visualizations**
- Algorithm growth curve (Recharts)
- Loop structure tree
- 3D animated background

**🐙 GitHub Repo Analyzer**
- Scan any public repository
- File-level complexity hotspots
- Ranked severity table

**🗃️ History & Persistence**
- MongoDB Atlas storage
- Restore previous analyses
- Language and timestamp filtering

</td>
</tr>
</table>

Additional features:

- 🔬 **Function-level complexity breakdown** per file
- 📱 **Responsive dashboard** — sidebar drawer on mobile, collapse on desktop
- 🧪 **Automated validation test suite** — regression accuracy testing
- 🌙 **Dark mode UI** with glassmorphism and micro-animations

---

## 📸 Screenshots

### Dashboard Overview
![Dashboard Overview](./screenshots/dashboard.png)

### Algorithm Complexity Result
![Complexity Result](./screenshots/complexity-result.png)

### Algorithm Growth Visualization
![Growth Visualization](./screenshots/growth-chart.png)

### Optimization Suggestions
![Optimization Panel](./screenshots/optimization.png)

### History Tracking
![History Page](./screenshots/history.png)

> 📁 Add your own screenshots to the `./screenshots/` directory to populate these previews.

---

## 🏗 System Architecture

```
┌───────────────────────────────────────────────────────────────┐
│                        Browser Client                          │
│                                                               │
│   ┌─────────────┐   ┌──────────────┐   ┌──────────────────┐  │
│   │ Monaco Code │──▶│ Language     │──▶│  Run Analysis    │  │
│   │   Editor    │   │   Selector   │   │     Button       │  │
│   └─────────────┘   └──────────────┘   └────────┬─────────┘  │
└────────────────────────────────────────────────-│─────────────┘
                                                  │
                              POST /api/analyze   │
                                                  ▼
┌───────────────────────────────────────────────────────────────┐
│                     Next.js API Route                         │
│                                                               │
│  Step 1 ──▶  Detect language                                  │
│  Step 2 ──▶  Route to parser  (JS: Babel AST / Others: Regex) │
│  Step 3 ──▶  Extract loops, nesting depth, recursion calls    │
│  Step 4 ──▶  Estimate Big-O complexity class                  │
│  Step 5 ──▶  Run optimization engine (pattern rule matching)  │
│  Step 6 ──▶  Persist result to MongoDB Atlas                  │
│  Step 7 ──▶  Return structured JSON payload                   │
└───────────────────────────────┬───────────────────────────────┘
                                │
                                ▼
┌───────────────────────────────────────────────────────────────┐
│                    Frontend Result Modules                    │
│                                                               │
│  ┌───────────────┐  ┌───────────────┐  ┌──────────────────┐   │
│  │  Metric Cards │  │ Growth Chart  │  │ Structure Panel  │   │
│  │  (Big-O, loops│  │  (Recharts)   │  │  (Loop Tree)     │   │
│  │  depth, recur)│  └───────────────┘  └──────────────────┘   │
│  └───────────────┘                                            │
│  ┌───────────────┐  ┌───────────────┐                         │
│  │ Optimization  │  │   Function    │                         │
│  │    Panel      │  │   Breakdown   │                         │
│  └───────────────┘  └───────────────┘                         │
└───────────────────────────────────────────────────────────────┘
```

### How AST Parsing Works (JavaScript)

For JavaScript, the system uses **@babel/parser** to convert source code into an Abstract Syntax Tree (AST), then traverses every node using **@babel/traverse** to:

1. Count `ForStatement`, `WhileStatement`, and `DoWhileStatement` nodes
2. Track nesting level of each loop (depth-first traversal)
3. Identify `CallExpression` nodes where callee matches the enclosing function name (recursion)
4. Map detected patterns to a Big-O classification table

For Python, Java, and C++, regex-based parsers identify the same structural patterns without requiring a full language parser.

---

## 🛠 Tech Stack

### Frontend

| Technology | Role |
|---|---|
| **Next.js 15** (App Router) | React framework, routing, server components |
| **TailwindCSS** | Utility-first responsive styling |
| **Monaco Editor** | VS Code-powered in-browser code editor |
| **Framer Motion** | UI animations, sidebar transitions, card entrances |
| **Recharts** | Interactive algorithm growth charts |
| **Three.js** / react-three-fiber | 3D animated background canvas |
| **Lucide React** | Consistent icon system |

### Backend

| Technology | Role |
|---|---|
| **Node.js 18+** | Server runtime |
| **Next.js API Routes** | Serverless REST endpoints |
| **@babel/parser** | JavaScript AST generation |
| **@babel/traverse** | AST node traversal and analysis |
| **Regex Parsers** | Python, Java, C++ structure detection |

### Database

| Technology | Role |
|---|---|
| **MongoDB Atlas** | Cloud-hosted NoSQL database |
| **MongoDB Node.js Driver** | Native driver (no Mongoose overhead) |

---

## 📂 Project Structure

```
smart-code-analyzer/
│
├── app/                              # Next.js App Router
│   ├── page.js                       # Main Code Analyzer dashboard
│   ├── layout.js                     # Root layout (DashboardLayout wrapper)
│   ├── globals.css                   # Global styles
│   ├── history/
│   │   └── page.js                   # Analysis history with restore
│   ├── repo-analyzer/
│   │   └── page.js                   # GitHub repository scanner
│   ├── validation-tests/
│   │   └── page.js                   # Automated test suite UI
│   └── api/
│       ├── analyze/route.js          # Core analysis endpoint
│       ├── repo-analyze/route.js     # Repository scan endpoint
│       └── history/route.js          # History fetch/store endpoint
│
├── components/
│   ├── ui/
│   │   ├── Sidebar.js                # Collapsible sidebar + mobile drawer
│   │   ├── Header.js                 # Sticky header with collapse toggle
│   │   ├── DashboardLayout.js        # Root layout wrapper component
│   │   ├── MetricCard.js             # KPI metric display cards
│   │   ├── VisualizationPanel.js     # Growth graph + structure tree wrapper
│   │   └── HistoryPanel.js           # Recent analysis inline panel
│   ├── animations/
│   │   └── Background3D.js           # Three.js 3D ambient background
│   ├── CodeEditor.js                 # Monaco editor with pattern highlights
│   ├── OptimizationPanel.js          # Optimization suggestion display
│   ├── FunctionAnalysisTable.js      # Per-function complexity breakdown
│   ├── AlgorithmGrowthGraph.js       # Recharts performance curve
│   ├── AlgorithmStructure.js         # Loop tree visualization
│   ├── IssuesPanel.js                # Code smell detection panel
│   ├── SuggestionsPanel.js           # Refactoring recommendations
│   ├── ScoreBadge.js                 # Overall complexity score badge
│   ├── HeatIndicator.js              # Complexity heat map indicators
│   └── TestResultsTable.js           # Validation test results table
│
├── lib/
│   ├── analyzer/
│   │   ├── bigO.js                   # Big-O estimator (loop + recursion analysis)
│   │   ├── functions.js              # Function-level scoped analysis
│   │   └── optimizationEngine.js     # Pattern-based optimization rule engine
│   ├── parsers/
│   │   ├── javascriptParser.js       # Babel AST parser + traversal
│   │   ├── pythonParser.js           # Python regex structure parser
│   │   ├── javaParser.js             # Java regex structure parser
│   │   └── cppParser.js              # C++ regex structure parser
│   ├── repoAnalyzer/
│   │   ├── githubFetcher.js          # GitHub API recursive tree walker
│   │   └── repoScanner.js            # Bulk file complexity pipeline
│   └── db/
│       └── mongodb.js                # MongoDB native driver connection
│
├── tests/
│   ├── complexityTests.js            # 6 algorithm test case dataset
│   └── runComplexityTests.js         # Node.js CLI test runner
│
├── .env.local                        # Local environment variables (not committed)
├── next.config.mjs
├── tailwind.config.js
├── jsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `v18` or higher
- [npm](https://www.npmjs.com/) `v9` or higher
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) account

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/smart-code-complexity-analyzer.git
cd smart-code-complexity-analyzer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your MongoDB Atlas connection string (see [Environment Variables](#-environment-variables)).

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

```
http://localhost:3000
```

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root of the project:

```env
# MongoDB Atlas Connection String
# Format: mongodb+srv://<user>:<password>@cluster.xxxxx.mongodb.net/<dbname>
MONGODB_URI=your_mongodb_connection_string
```

| Variable | Description | Required |
|---|---|:---:|
| `MONGODB_URI` | MongoDB Atlas cluster connection string | ✅ |

> **Note:** The application will still perform code analysis without a database connection, but analysis history will not be saved.

---

## 💡 Usage

### Analyzing Code

1. Open the application at `http://localhost:3000`
2. **Paste** your algorithm into the Monaco code editor — or click **Load Sample** to choose a demo
3. **Select** the programming language from the dropdown (JavaScript, Python, Java, C++)
4. Click **Run Analysis**

The dashboard will populate with:

| Result | Description |
|---|---|
| **Estimated Big-O** | The predicted time complexity class |
| **Loops Detected** | Total number of loop constructs found |
| **Nesting Depth** | Maximum depth of nested loop structures |
| **Recursion** | Whether self-calling functions were detected |
| **Growth Chart** | Interactive curve showing algorithmic scaling |
| **Structure Tree** | Visual representation of the loop hierarchy |
| **Optimization** | If applicable — a suggested refactor with better complexity |

### Scanning a GitHub Repository

1. Click **Repo Analyzer** in the sidebar
2. Enter a public GitHub repository URL
3. Click **Analyze Repository**
4. Review the **Complexity Hotspots** table sorted by worst-performing files

### Viewing History

Navigate to **History** to browse, filter, and restore all past analyses saved to MongoDB Atlas.

---

## 📊 Example Output

**Input:**
```javascript
function findDuplicates(arr) {
  const duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) duplicates.push(arr[i]);
    }
  }
  return duplicates;
}
```

**Analysis Result:**
```
┌─────────────────────────────────────────┐
│  Estimated Complexity:   O(n²)          │
│  Loops Detected:         2              │
│  Nesting Depth:          2              │
│  Recursion:              None           │
└─────────────────────────────────────────┘

⚡ Optimization Detected: Nested Loop Reduction
   Reason: Using a Set eliminates the inner loop comparison.
   Improved Complexity: O(n)

   function findDuplicates(arr) {
     const seen = new Set();
     return arr.filter(item => {
       if (seen.has(item)) return true;
       seen.add(item);
       return false;
     });
   }
```

---

## 🧪 Validation Test Suite

The project includes an automated regression test harness to validate the accuracy of the complexity detection engine against known algorithms.

### Run in Browser

Navigate to `/validation-tests` and click **Execute Run** to test all algorithms via the API.

### Run via CLI

```bash
node tests/runComplexityTests.js
```

### Included Test Cases

| Algorithm | Language | Expected | Tests |
|---|---|:---:|:---:|
| Nested Loop Matrix Traversal | JavaScript | `O(n²)` | ✅ |
| Binary Search | Java | `O(log n)` | ✅ |
| Triple Nested Loop | C++ | `O(n³)` | ✅ |
| Linear Search | Python | `O(n)` | ✅ |
| Fibonacci Recursion | JavaScript | `O(2^n)` | ✅ |
| Merge Sort Pattern | Java | `O(n log n)` | ✅ |

---

## 🔮 Future Improvements

- [ ] **AI/ML Complexity Prediction** — Train a model on labeled algorithm datasets for higher accuracy than regex/AST heuristics
- [ ] **IDE Plugin** — VS Code extension for real-time in-editor complexity feedback as you type
- [ ] **More Languages** — TypeScript, Go, Rust, Ruby support
- [ ] **Space Complexity** — Estimate memory usage alongside time complexity
- [ ] **CI/CD Integration** — GitHub Action to flag PRs introducing `O(n³)+` regressions
- [ ] **Real-Time Analysis** — Debounced live analysis while editing
- [ ] **Team Dashboard** — Multi-user support with shared history and project views

---

## 🤝 Contributing

Contributions are welcome! Here's how to get involved:

1. **Fork** the repository
2. **Create** a new feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit** your changes with a clear message
   ```bash
   git commit -m "feat: add support for TypeScript parsing"
   ```
4. **Push** to your fork
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open** a Pull Request against the `main` branch

### Guidelines

- Do not modify the core parsing engines without corresponding test coverage
- Add test cases to `tests/complexityTests.js` for any new language patterns
- Keep components focused and follow the existing file structure

---

## 👨‍💻 Author

**Faraaz**
*Full Stack Developer*

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

```
MIT License — Copyright (c) 2026 Faraaz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
of the Software, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
```

---

<div align="center">

Made with ❤️ using **Next.js** · **TailwindCSS** · **MongoDB Atlas**

</div>
