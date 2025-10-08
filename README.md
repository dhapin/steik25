# steik25

A modern web application built with Next.js 15, React 19, TypeScript, and Tailwind CSS v4.

## 📋 Prerequisites

Before you begin, make sure you have the following installed on your computer:

- **Node.js** (version 18.18 or higher) - [Download here](https://nodejs.org/)
  - To check if you have Node.js installed, open your terminal and run: `node --version`
- **npm** (comes with Node.js) or **yarn** or **pnpm**
- **Git** - [Download here](https://git-scm.com/)
- A code editor like **VS Code** - [Download here](https://code.visualstudio.com/)

## 🚀 Getting Started

Follow these steps to set up the project on your local machine:

### 1. Clone the Repository

Open your terminal (Command Prompt, PowerShell, or Terminal) and run:

```bash
git clone https://github.com/dhapin/steik25.git
cd steik25
```

### 2. Install Dependencies

Install all the required packages:

```bash
npm install
```

**Note:** This might take a few minutes. You'll see a progress bar as packages are downloaded.

### 3. Run the Development Server

Start the local development server:

```bash
npm run dev
```

You should see output like:
```
▲ Next.js 15.5.4
- Local:        http://localhost:3000
- Turbopack (Experimental)

✓ Starting...
✓ Ready in 2.3s
```

### 4. View the Application

Open your web browser and go to:
```
http://localhost:3000
```

You should see the Next.js welcome page! 🎉

### 5. Make Your First Edit

1. Open the project folder in VS Code
2. Navigate to `src/app/page.tsx`
3. Make a change to any text on the page
4. Save the file (Ctrl+S or Cmd+S)
5. Watch your browser automatically reload with the changes!

## 📁 Project Structure

Here's what the important folders and files do:

```
steik25/
├── src/
│   └── app/                 # All your pages and routes go here
│       ├── page.tsx         # Homepage (http://localhost:3000)
│       ├── layout.tsx       # Shared layout wrapper for all pages
│       ├── globals.css      # Global styles and Tailwind CSS
│       └── favicon.ico      # Website icon
├── public/                  # Static files (images, icons)
├── package.json             # Project dependencies and scripts
├── next.config.ts           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
└── tailwind.config.ts       # Tailwind CSS configuration
```

## 🛠️ Available Commands

Run these commands in your terminal from the project folder:

| Command | What it does |
|---------|-------------|
| `npm run dev` | Starts development server at http://localhost:3000 |
| `npm run build` | Creates an optimized production build |
| `npm start` | Runs the production build (run `npm run build` first) |
| `npm run lint` | Checks your code for errors and style issues |

## 🎨 Styling with Tailwind CSS

This project uses **Tailwind CSS v4**. Add styles directly in your JSX:

```tsx
<div className="flex items-center justify-center bg-blue-500 text-white p-4 rounded-lg">
  Hello World
</div>
```

**Common Tailwind classes:**
- `flex`, `grid` - Layout
- `p-4`, `m-2` - Padding/Margin (4 = 16px, 2 = 8px)
- `text-center`, `font-bold` - Text styling
- `bg-blue-500`, `text-white` - Colors
- `rounded-lg`, `shadow-md` - Borders/Shadows

📚 [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🧩 Key Technologies

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS v4** - Utility-first CSS framework
- **Turbopack** - Fast bundler (faster than Webpack)

## 🐛 Troubleshooting

### Port 3000 is already in use

If you see an error that port 3000 is busy:

```bash
# Windows (PowerShell)
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

Or run on a different port:
```bash
npm run dev -- -p 3001
```

### Dependencies won't install

Try deleting `node_modules` and reinstalling:

```bash
# Windows (PowerShell)
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install

# Mac/Linux
rm -rf node_modules package-lock.json
npm install
```

### Changes aren't showing up

1. Hard refresh your browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear your browser cache
3. Restart the dev server: Stop it (Ctrl+C) and run `npm run dev` again

## 📖 Learning Resources

New to Next.js or React? Start here:

- [Next.js Documentation](https://nextjs.org/docs) - Official Next.js docs
- [Learn Next.js](https://nextjs.org/learn) - Interactive tutorial
- [React Documentation](https://react.dev/) - Official React docs
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Learn TypeScript
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Styling guide

## 🤝 Getting Help

- Check the [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions)
- Ask questions in the project's issues or discussions
- Read the documentation links above

## 📝 Next Steps

Once you're comfortable with the basics:

1. Create a new page in `src/app/about/page.tsx`
2. Add components in a new `src/components/` folder
3. Learn about [Next.js routing](https://nextjs.org/docs/app/getting-started/linking-and-navigating)
4. Explore [React Server Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

## 🚢 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com/new)
3. Vercel will automatically detect Next.js and deploy your app!

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

**Happy coding! 🚀**
