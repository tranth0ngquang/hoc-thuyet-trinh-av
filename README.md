# Bilingual Comparison Tool

A beautiful web application for comparing English and Vietnamese text side by side, built with Next.js and featuring a modern glassmorphism design with bento grid layout.

## Features

- ✨ **Glassmorphism Design**: Modern glass-like UI with beautiful transparency effects
- 📱 **Responsive Bento Grid Layout**: Adaptable grid system that works on all devices
- 🔤 **Bilingual Support**: Side-by-side comparison of English and Vietnamese text
- ➕ **Dynamic Row Management**: Add and remove text pairs as needed
- 🎨 **Beautiful Gradient Background**: Eye-catching gradient background
- ⚡ **Real-time Updates**: Instant text updates as you type

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Heroicons** - Beautiful SVG icons
- **React Hooks** - Modern React state management

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles with glassmorphism
│   ├── layout.tsx          # App layout
│   └── page.tsx            # Main page
└── components/
    └── BilingualComparison.tsx  # Main comparison component
```

## Usage

1. **Add Text**: Enter your English text in the left input and Vietnamese text in the right input
2. **Add Rows**: Click the "Add New Row" button to create additional text pairs
3. **Delete Rows**: Click the trash icon to remove unwanted rows (minimum 1 row required)
4. **Real-time Comparison**: See your comparisons update instantly as you type

## Customization

### Glassmorphism Styles

The glassmorphism effects are defined in `globals.css`:

- `.glass-card` - Main card styling
- `.glass-button` - Button styling  
- `.glass-input` - Input field styling

### Colors and Gradients

The background gradient can be customized in the `BilingualComparison` component by modifying the `bg-gradient-to-br` classes.

## Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
