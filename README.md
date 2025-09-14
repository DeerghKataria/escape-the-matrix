# 🕶️ Escape the Matrix - Financial Freedom Calculator

> *"What if I told you... financial freedom was possible?"* - Morpheus (probably)

A Matrix-themed financial calculator that helps you plan your escape from the corporate matrix through smart investing and financial planning. Built with React, TypeScript, and Tailwind CSS.

## ✨ Features

### 🔴 Take the Red Pill (Core Features)
- **Interactive Financial Calculator**: Calculate monthly savings needed for your financial freedom
- **Multiple Investment Scenarios**: Blue Pill (8%), Red Pill (12%), and Neo Mode (15%) return rates
- **Risk Tolerance Adjustment**: Customize scenarios based on your risk appetite
- **Real-time Matrix Digital Rain**: Authentic Japanese characters falling like in the movie
- **Financial Metrics Dashboard**: Track your progress with Freedom Score, estimated timeline, and monthly power

### 💊 Choose Your Path
- **Blue Pill (Conservative)**: Stay comfortable with 8% returns
- **Red Pill (Moderate)**: See how deep the rabbit hole goes with 12% returns  
- **Neo Mode (Aggressive)**: You are The One - 15% returns for the chosen

### 🎯 Financial Insights
- Monthly and yearly savings requirements
- Percentage of income needed for each scenario
- Total returns calculation
- Time to financial freedom estimation
- Dynamic risk-adjusted projections

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/DeerghKataria/escape-the-matrix.git
   cd escape-the-matrix
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to enter the Matrix

### Build for Production
```bash
npm run build
npm run preview
```

## 🎮 How to Use

1. **Set Your Target**: Enter your financial freedom amount (e.g., $100,000)
2. **Choose Your Timeline**: Use the slider to select years (1-30)
3. **Enter Your Income**: Add monthly income to see percentage requirements
4. **Adjust Risk Tolerance**: Slide to match your investment comfort level
5. **Choose Your Pill**: Compare the three investment scenarios
6. **Plan Your Escape**: Use the calculations to plan your path to freedom

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Animations**: Custom CSS + Canvas API
- **Deployment**: Ready for Vercel, Netlify, or any static host

## 📁 Project Structure

```
escape-the-matrix/
├── src/
│   ├── components/
│   │   ├── MatrixRain.tsx          # A component for a digital rain animation.
│   │   └── FinancialMetrics.tsx    # A component to display financial data.
│   ├── App.tsx                # The main application component.
│   ├── main.tsx               # The entry point for the application.
│   └── index.css              # Main stylesheet for the application's look and feel.
├── vite-env.d.ts              # TypeScript declaration for Vite environment variables.
├── CHANGELOG.md               # A file documenting changes made to the project.
├── CONTRIBUTING.md            # Guidelines for contributing to the project.
├── eslint.config.js           # Configuration for ESLint, a code linter.
├── index.html                 # The main HTML file.
├── LICENSE                    # The license under which the project is distributed.
├── package-lock.json          # A file that locks down the versions of installed dependencies.
├── package.json               # Contains project metadata and a list of dependencies.
├── postcss.config.js          # Configuration for PostCSS, a tool for transforming CSS.
├── README.md                  # Project information and documentation.
├── tailwind.config.js         # Configuration for Tailwind CSS.
├── tsconfig.app.json          # TypeScript configuration for the application.
├── tsconfig.json              # Base TypeScript configuration.
├── tsconfig.node.json         # TypeScript configuration for Node.js.
└── vite.config.ts             # Configuration for Vite, the build tool.
```

## 🎨 Customization

### Modify Investment Scenarios
Edit the `baseScenarios` array in `App.tsx`:
```typescript
const baseScenarios = [
  { rate: 0.08, label: 'Blue Pill (8%)', description: 'Stay in the comfort zone' },
  { rate: 0.12, label: 'Red Pill (12%)', description: 'See how deep the rabbit hole goes' },
  { rate: 0.15, label: 'Neo Mode (15%)', description: 'You are The One' }
];
```

### Customize Matrix Rain
Adjust the animation in `MatrixRain.tsx`:
- Change `chars` variable for different characters
- Modify `fontSize` for character size
- Adjust animation speed in the `setInterval`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎬 Inspiration

Inspired by the Matrix trilogy and the philosophy of financial independence. Remember:

> *"There is no spoon... only compound interest."*

## 🙏 Acknowledgments

- The Wachowski Sisters for creating The Matrix
- The FIRE (Financial Independence, Retire Early) community
- All the rebels fighting against the financial matrix

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the documentation
- Remember: "There is no try, only do... or do not."

---

**Disclaimer**: This is a educational tool for financial planning. Past performance doesn't guarantee future results. Always consult with financial advisors for serious investment decisions. The Matrix is a metaphor... or is it? 🤔

*Built with ❤️ and lots of ☕ by financial rebels*