# 📋 Task Flow

<div align="center">

![Task Flow Banner](https://img.shields.io/badge/Task%20Flow-Todo%20App-6366f1?style=for-the-badge&logo=react&logoColor=white)

**A beautiful, feature-rich Todo application built with React, Vite, and Tailwind CSS**

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=flat-square&logo=github)](https://ahmed-waheed1.github.io/taskflow)
[![React](https://img.shields.io/badge/React-18.2.0-61dafb?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646cff?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[Live Demo](https://ahmed-waheed1.github.io/taskflow) • [Report Bug](https://github.com/ahmed-waheed1/taskflow/issues) • [Request Feature](https://github.com/ahmed-waheed1/taskflow/issues)

</div>

---

## ✨ Features

<table>
  <tr>
    <td width="50%">
      
### 🎯 Core Features
- ✅ **Full CRUD Operations** - Create, Read, Update, Delete tasks
- 📁 **Category System** - Organize tasks into 6 categories
- ✔️ **Task Completion** - Mark tasks as complete/incomplete
- 🔍 **Smart Search** - Real-time search across titles and descriptions
- 🎨 **Dark/Light Theme** - Beautiful theme switching with persistence

    </td>
    <td width="50%">
      
### 🚀 Advanced Features
- 📊 **Progress Tracking** - Visual progress bars per category
- 🎯 **Multi-Filter System** - Filter by category and status
- 💾 **LocalStorage** - Automatic data persistence
- 📱 **Fully Responsive** - Works on all devices
- 🎨 **Modern UI/UX** - Smooth animations and gradients

    </td>
  </tr>
</table>

---

## 🎬 Demo

<div align="center">

### Light Theme
![Light Theme Screenshot](screenshots/lightTheme.png)

### Dark Theme
![Dark Theme Screenshot](screenshots/darkTheme.png)

</div>

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| ![React](https://img.shields.io/badge/React-61dafb?style=flat-square&logo=react&logoColor=black) | UI Framework |
| ![Vite](https://img.shields.io/badge/Vite-646cff?style=flat-square&logo=vite&logoColor=white) | Build Tool |
| ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white) | Styling |
| ![Lucide](https://img.shields.io/badge/Lucide-F56565?style=flat-square&logo=lucide&logoColor=white) | Icons |
| ![LocalStorage](https://img.shields.io/badge/LocalStorage-FFA500?style=flat-square&logo=html5&logoColor=white) | Data Persistence |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 16.0 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ahmed-waheed1/taskflow.git

# Navigate to project directory
cd taskflow

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
taskflow/
├── src/
│   ├── components/           # React components
│   │   ├── Header.jsx        # App header with theme toggle
│   │   ├── ThemeToggle.jsx   # Theme switch component
│   │   ├── ProgressBar.jsx   # Progress bar component
│   │   ├── ProgressOverview.jsx  # Category progress overview
│   │   ├── SearchFilter.jsx  # Search and filter controls
│   │   ├── TaskForm.jsx      # Add/Edit task form
│   │   ├── TaskItem.jsx      # Individual task card
│   │   ├── TaskList.jsx      # Task list container
│   │   └── StatsFooter.jsx   # Statistics footer
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles (Tailwind)
├── public/                   # Static assets
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies and scripts
```

---

## 🎯 Component Architecture

```mermaid
graph TD
    A[App.jsx] --> B[Header]
    B --> C[ThemeToggle]
    A --> D[ProgressOverview]
    D --> E[ProgressBar]
    A --> F[SearchFilter]
    A --> G[TaskForm]
    A --> H[TaskList]
    H --> I[TaskItem]
    A --> J[StatsFooter]
```

---

## 🎨 Features Breakdown

### 📋 Task Management

Create tasks with:
- Title (required)
- Description (optional)
- Category selection (6 options)

### 🏷️ Categories

- 💼 Work
- 👤 Personal
- 📚 Study
- 💪 Health
- 🛒 Shopping
- ⚡ Other

### 🔍 Search & Filter

- **Search**: Real-time search by title or description
- **Category Filter**: Filter tasks by specific category or view all
- **Status Filter**: Show All, Pending, or Completed tasks

### 📊 Progress Tracking

Visual progress bars show completion percentage for each category with:
- Completed task count
- Total task count
- Percentage display

### 💾 Data Persistence

All data is automatically saved to browser LocalStorage:
- Tasks persist across sessions
- Theme preference is remembered
- No backend required

---

## ⚙️ Configuration

### Vite Configuration

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/taskflow/", // For GitHub Pages
});
```

### Tailwind CSS

Tailwind is configured using the Vite plugin. Import in `index.css`:

```css
@import "tailwindcss";
```

---

## 🎨 Customization

### Adding New Categories

In `TaskForm.jsx`, update the categories array:

```javascript
const categories = ['Work', 'Personal', 'Study', 'Health', 'Shopping', 'Other', 'YourNewCategory'];
```

### Changing Colors

Modify gradient classes throughout components:

```javascript
// Change from indigo-purple to blue-cyan
className="bg-gradient-to-r from-indigo-500 to-purple-500"
// to
className="bg-gradient-to-r from-blue-500 to-cyan-500"
```

### Adding New Features

The modular structure makes it easy to add:
- Task priorities
- Due dates
- Subtasks
- Tags
- Notifications

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Keep components modular and reusable
- Add comments for complex logic
- Test on multiple browsers
- Update documentation

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@ahmed-waheed1](https://github.com/ahmed-waheed1)
- LinkedIn: [Ahmed Waheed](https://linkedin.com/in/ahmed-waheed11)
---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - The UI framework
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide](https://lucide.dev/) - Beautiful icon library
---

## 📈 Roadmap

- [ ] Add task priorities (High, Medium, Low)
- [ ] Implement due dates with calendar picker
- [ ] Add task sorting options
- [ ] Create subtasks feature
- [ ] Add drag-and-drop functionality
- [ ] Implement task tags
- [ ] Add export/import functionality
- [ ] Create mobile app version
- [ ] Add collaboration features
- [ ] Integrate with calendar apps

---

## 🐛 Known Issues

Currently no known issues. If you find a bug, please [open an issue](https://github.com/ahmed-waheed1/taskflow/issues).

---

<div align="center">

### ⭐ Star this repository if you found it helpful!

**Made with ❤️ and React**

[⬆ Back to Top](#-task-flow)

</div>