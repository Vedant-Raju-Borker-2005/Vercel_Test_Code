# 🎓 EduPulse Premium — Next-Gen College Discovery & Decision Platform

![EduPulse Hero](https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop)

**EduPulse Premium** is an enterprise-grade, highly interactive **College Discovery, Rank Prediction, and Decision Analytics Platform**. Built with modern web design principles (Glassmorphism, Tailwind CSS, Lucide Icons, and rich micro-animations), EduPulse empowers high school graduates, exam aspirants, and parents to navigate the complex higher education landscape with complete clarity.

---

## ✨ Key Features & Capabilities

### 🔍 1. Advanced Interactive Directory & Intelligent Search
* **Multi-Parameter Search:** Instantly search institutions by name, city, or entrance exam (e.g., IIT, BITS, Vellore, JEE, NEET).
* **Granular Filtering:** Real-time filtering by State/Region, Course Stream (Engineering, Medical, Management), and Max Annual Fees.
* **Responsive Pagination & Quick Stats:** Live result counters and seamless page transitions.

### ⚖️ 2. Matrix Comparator & Decision Tray (`CompareColleges.tsx`)
* **Persistent Comparison Tray:** Pin up to 4 colleges to your comparison dock from anywhere in the application.
* **Side-by-Side Analytics:** Compare cutoff ranks, annual fees, student ratings, campus acreage, and placement statistics in an elegant side-by-side matrix.
* **Winning Highlights:** The comparator automatically highlights the best metrics (e.g., highest package or lowest tuition) across selected colleges.

### 📊 3. Deep-Dive Institution Profiles (`CollegeDetail.tsx`)
* **Placement Statistics:** Detailed breakdown of Highest Packages, Average Salaries, and top recruiting companies (Google, Microsoft, Amazon, TCS).
* **Verified Cutoff Ranks:** Year-on-year closing rank trends across general and reserved categories.
* **Campus Tour & Facilities:** Immersive photo galleries, hostel fee structures, Wi-Fi availability, library sizing, and sports complexes.
* **Authentic Reviews:** Verified student ratings, pros & cons, and alumni feedback.

### 🔮 4. AI-Powered Rank & Exam Predictor (`PredictorTool.tsx`)
* Input your target entrance exam (JEE Main, JEE Advanced, NEET, BITSAT) and estimated rank/score.
* Instantly generate a personalized list of "Sure Shot", "Probable", and "Reach" colleges based on historical counseling data.

### 💬 5. Interactive Q&A Discussion Community (`QnADiscussion.tsx`)
* **Community Forum:** Ask questions, seek counseling advice, and share admission strategies with peers and verified mentors.
* **Upvote Engine:** Real-time upvoting, tag filtering (e.g., *#Placements*, *#HostelLife*, *#Cutoffs*), and nested comment responses.

### 🔒 6. Bookmarks & Personal Dashboard (`AuthSaved.tsx`)
* Save your favorite colleges for offline access and counseling reference.
* Manage personal user profiles and save customized comparison table presets.

---

## 💻 Tech Stack & Architecture

* **Frontend Framework:** React 19 + Vite (TypeScript)
* **Styling & UI System:** Tailwind CSS v4 + Lucide React Icons + Glassmorphic UI Tokens
* **Bundling & Optimization:** Vite Singlefile Plugin (`vite-plugin-singlefile`) for ultra-fast, zero-latency asset loading.
* **State Management:** Custom Client-Side Mock Database (`db.ts`) simulating high-speed asynchronous REST endpoints with zero external dependencies.

---

## 🚀 Quick Start Guide

### Prerequisites
* Ensure you have **Node.js** (v18 or higher) and **npm** installed on your system.

### Installation & Execution

1. **Clone or Open the Repository:**
   Navigate to the project root directory in your terminal:
   ```bash
   cd "college-discovery-platform-mvp (2)"
   ```

2. **Install Dependencies:**
   Run the following command to install all necessary packages:
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   Launch the high-performance Vite development server:
   ```bash
   npm run dev
   ```

4. **Access the Application:**
   Open your browser and navigate to:
   👉 **http://localhost:5173/**

---

## 📦 Build for Production

To create a highly optimized production bundle:
```bash
npm run build
```
The output will be cleanly compiled into the `dist/` directory, optimized with single-file asset inlining for rapid deployment on Vercel, Netlify, or AWS S3.

---

## 🛡️ License & Attribution

Designed and engineered for aspiring students worldwide. Licensed under the MIT License.
