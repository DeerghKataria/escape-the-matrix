# Contributing to Escape the Matrix

First off, thank you for considering contributing to Escape the Matrix! It's people like you that make this project a great tool for financial freedom.

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps which reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed after following the steps**
- **Explain which behavior you expected to see instead and why**
- **Include screenshots if possible**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Provide specific examples to demonstrate the steps**
- **Describe the current behavior and explain which behavior you expected to see instead**
- **Explain why this enhancement would be useful**

### Pull Requests

1. Fork the repo and create your branch from `main`
2. If you've added code that should be tested, add tests
3. If you've changed APIs, update the documentation
4. Ensure the test suite passes
5. Make sure your code lints
6. Issue that pull request!

## Development Process

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/escape-the-matrix.git
   cd escape-the-matrix
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation if needed

5. **Test your changes**
   ```bash
   npm run build
   npm run preview
   ```

## Style Guidelines

### TypeScript/React
- Use TypeScript for all new code
- Follow React hooks best practices
- Use functional components
- Prefer const assertions where appropriate

### CSS/Styling
- Use Tailwind CSS classes
- Follow the Matrix theme color scheme
- Maintain responsive design
- Use semantic class names

### Git Commit Messages
- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests liberally after the first line

## Project Structure

```
src/
├── components/          # Reusable React components
├── hooks/              # Custom React hooks (if any)
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
└── styles/             # Global styles and themes
```

## Financial Calculations

When contributing to financial calculations:
- Ensure accuracy of mathematical formulas
- Add comments explaining complex calculations
- Consider edge cases (negative numbers, zero values)
- Test with various input ranges

## Matrix Theme Guidelines

- Maintain the green-on-black color scheme
- Use Matrix-inspired terminology
- Keep references tasteful and relevant
- Ensure accessibility despite the dark theme

## Questions?

Don't hesitate to ask questions! You can:
- Open an issue with the "question" label
- Reach out to maintainers
- Check existing documentation

Remember: "There is no spoon... only good code!" 🥄

Thank you for contributing! 🚀