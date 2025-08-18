# Melody Player - Music Player Application

A modern, responsive music player built with Next.js 15, React 19, and Tailwind CSS.

## 🚀 Features

- **Modern UI**: Built with Radix UI components and Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Theme Support**: Light and dark mode with next-themes
- **Music Controls**: Play, pause, skip, and volume control
- **Playlist Management**: Create and manage your music playlists
- **Beautiful Animations**: Smooth transitions and hover effects

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Frontend**: React 19
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **Theme**: next-themes

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** version 18.17 or higher
- **npm** (comes with Node.js) or **pnpm**

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/mohitcode439/melodyPlayer.git
cd melodyPlayer-main
```

### 2. Install Dependencies

```bash
# Primary method (recommended for React 19 compatibility)
npm install --legacy-peer-deps

# Alternative method (if the above doesn't work)
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
melodyPlayer-main/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── ui/                # Reusable UI components
│   ├── music-player.tsx   # Main music player
│   ├── playlist.tsx       # Playlist component
│   └── controls.tsx       # Music controls
├── lib/                   # Utility functions and types
├── hooks/                 # Custom React hooks
└── public/                # Static assets
```

## 🎵 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Key Components

### Music Player (`components/music-player.tsx`)
The main music player interface with play/pause controls and progress bar.

### Playlist (`components/playlist.tsx`)
Manages the music playlist with add/remove functionality.

### Controls (`components/controls.tsx`)
Music playback controls including volume, skip, and shuffle.

### Theme Provider (`components/theme-provider.tsx`)
Handles light/dark theme switching.

## 🎨 Customization

The application uses Tailwind CSS for styling. You can customize colors, spacing, and other design tokens in the `tailwind.config.ts` file.

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔧 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   ```bash
   # Kill the process using port 3000
   npx kill-port 3000
   # Or use a different port
   npm run dev -- -p 3001
   ```

2. **Dependency installation issues**
   ```bash
   # Primary solution for React 19 compatibility
   npm install --legacy-peer-deps
   
   # Alternative solutions
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build errors**
   ```bash
   # Check for TypeScript errors
   npx tsc --noEmit
   # Run linting
   npm run lint
   ```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information

---

**Happy coding! 🎵✨**
