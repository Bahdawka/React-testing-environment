# React Test Project

## Project Goal
This is a React application built with TypeScript and Vite, designed as a testing and development environment for React components. The project serves as a foundation for building scalable React applications with comprehensive testing capabilities.

### Features
- **React 19** with TypeScript support
- **Vite** for fast development and building
- **Comprehensive testing setup** with Vitest, React Testing Library, and Jest DOM
- **ESLint** for code quality and consistency
- **Test coverage reporting** with V8 provider

### Installation & Setup

1. **Clone the repository**:
```
```

2. **Install dependencies:**
```bash
npm install
```

###  Running the Project

#### Development Mode
```bash
npm run dev
```

### Running Tests

#### Run Tests (Watch Mode)
```bash
npm test
```
Runs tests in watch mode with automatic re-execution on file changes

### Project Structure
```
react-test/
├── public/              # Static assets
├── src/                 # Source code
│   ├── assets/          # Static assets (images, icons)
│   ├── components/      # React components
│   │   └── PostList.tsx # Post list component
│   ├── App.css          # App component styles
│   ├── App.tsx          # Main App component
│   ├── App.test.tsx     # App component tests
│   ├── index.css        # Global styles
│   ├── main.tsx         # Application entry point
│   └── main.test.tsx    # Main file tests
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── tsconfig.app.json    # App TypeScript configuration
├── tsconfig.node.json   # Node TypeScript configuration
├── eslint.config.js     # ESLint configuration
└── README.md           # Project documentation
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run coverage` - Generate test coverage report
- `npm run lint` - Check code quality with ESLint

## License
This project is open source and available under the MIT License.

---