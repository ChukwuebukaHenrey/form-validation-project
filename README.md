I’ve reviewed the project structure and implementation. I’ll now replace the README with a polished overview, setup instructions, validation behavior, and project structure.## Form Validation Project

A responsive, accessible profile and signup form built with vanilla JavaScript. The project validates personal, contact, location, password, and consent fields with clear inline feedback and a native success dialog.

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Project-blue?style=for-the-badge)](https://chukwuehukahenrey.github.io/form-validation-project/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Webpack](https://img.shields.io/badge/Webpack-5-8DD6F9?style=for-the-badge&logo=webpack&logoColor=black)](https://webpack.js.org/)
[![License](https://img.shields.io/badge/License-ISC-green?style=for-the-badge)](LICENSE)

## Overview

This form demonstrates practical client-side validation using the browser's Constraint Validation API, custom validation rules, modular JavaScript, and accessible error reporting. Validation runs as users type and again when the form is submitted, preventing invalid submissions while providing immediate, human-readable feedback.

## Features

- Real-time field validation
- Built-in and custom HTML validity states
- First and last name format validation
- Email address validation
- Country-specific postal code validation
- Country-aware phone number length checks
- Password confirmation matching
- Gender and terms consent validation
- Accessible inline error messages
- Keyboard-friendly native `<dialog>` success modal
- Responsive desktop and mobile layout
- Modular, maintainable validator functions
- ESLint and Prettier configuration
- Webpack development server and production builds

## Validation Coverage

| Field | Validation |
| --- | --- |
| First name | Required, minimum 3 characters, allowed name characters |
| Last name | Required, minimum 3 characters, allowed name characters |
| Email | Required, minimum 8 characters, valid email format |
| Country code | Updates phone placeholder and digit requirements |
| Phone number | Required, country-specific length, digits and formatting characters |
| Country | Required selection |
| Postal code | Required and matched to the selected country's format |
| Password | Required, minimum 8 characters |
| Confirm password | Required and must match the password |
| Gender | One option must be selected |
| Terms | Acceptance is required |

## Supported Postal Code Formats

| Country | Format | Example |
| --- | --- | --- |
| Nigeria | 6 digits | `100001` |
| Ghana | `XX-123-1234` | `GA-183-8164` |
| South Africa | 4 digits | `2000` |
| United States | 5 digits or ZIP+4 | `12345` or `12345-6789` |
| United Kingdom | UK postcode pattern | `SW1A 1AA` |
| China | 6 digits | `100000` |
| Germany | 5 digits | `10115` |

## Tech Stack

- HTML5
- CSS3
- JavaScript ES6+
- Webpack 5
- HTML Webpack Plugin
- ESLint
- Prettier
- GitHub Pages

## Project Structure

```text
form-validation-project/
├── dist/
├── src/
│   ├── index.html
│   ├── index.js
│   ├── rules.js
│   ├── styles.css
│   ├── validators.js
│   └── highFive.svg
├── closeBtn.svg
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── webpack.config.js
├── .prettierrc
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/ChukwuebukaHenrey/form-validation-project.git
cd form-validation-project
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Webpack Dev Server opens the project in your default browser and watches the source files for changes.

### Production Build

Create an optimized distribution bundle:

```bash
npm run build
```

The generated files are written to the `dist/` directory.

### Code Quality

Run ESLint:

```bash
npm run lint
```

Format the project:

```bash
npm run format
```

## How It Works

1. The form listens for input and change events on each field.
2. Validator functions use native validity properties such as `valueMissing`, `typeMismatch`, and `tooShort`.
3. Custom messages are applied with `setCustomValidity()`.
4. Inline error elements receive updated text through `aria-live="polite"`.
5. On submission, every field validator runs before the form can be accepted.
6. A valid submission opens a native `<dialog>` confirmation and resets the form when closed.

## Accessibility

- Semantic HTML and fieldsets organize related controls
- Labels are associated with every input
- Validation errors are linked using `aria-describedby`
- Invalid fields expose `aria-invalid`
- Live regions announce validation feedback
- Native dialog elements provide focus management
- Decorative images use empty alternative text and `aria-hidden`

## Deployment

The project can be deployed to GitHub Pages from the repository's build output. To deploy manually:

1. Run `npm run build`.
2. Push the contents of `dist/` to a `gh-pages` branch or configure GitHub Pages to use that branch.
3. Open the GitHub Pages URL shown in the repository settings.

## Roadmap

- Add automated unit and integration tests
- Improve validation for additional countries and phone formats
- Strengthen password complexity requirements
- Add internationalization support
- Implement backend submission and persistence

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature
```

3. Commit your changes:

```bash
git commit -m "Add your feature"
```

4. Push the branch and open a pull request.

## License

This project is licensed under the ISC License. See `package.json` for package metadata.

## Author

**Chukwuebuka Henrey**

- GitHub: [@ChukwuebukaHenrey](https://github.com/ChukwuebukaHenrey)

---

If you find this project useful, consider giving it a ⭐ on GitHub.

I created a complete professional README for the project.

```markdown
# Form Validation Project

A responsive, accessible profile form with real-time client-side validation for personal, contact, location, and account details.

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Project-blue?style=for-the-badge)](https://chukwuehukahenrey.github.io/form-validation-project/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Webpack](https://img.shields.io/badge/Webpack-5-8DD6F9?style=for-the-badge&logo=webpack&logoColor=black)](https://webpack.js.org/)
[![License](https://img.shields.io/badge/License-ISC-green?style=for-the-badge)](LICENSE)

## Overview

This project demonstrates practical form validation using vanilla JavaScript, the Constraint Validation API, modular validator functions, and accessible error feedback.

Validation occurs as users enter information and again during submission, preventing invalid submissions while providing clear, field-specific guidance.

## Features

- Real-time validation
- Custom inline error messages
- Email and name validation
- Country-specific postal code validation
- Country-aware phone number validation
- Password confirmation matching
- Gender and terms consent validation
- Accessible live error announcements
- Native success dialog
- Responsive layout
- ESLint and Prettier integration
- Webpack development and production builds

## Validation Coverage

| Field | Validation |
| --- | --- |
| First name | Required, at least 3 characters, valid name characters |
| Last name | Required, at least 3 characters, valid name characters |
| Email | Required, at least 8 characters, valid email format |
| Country code | Updates phone placeholder and digit requirements |
| Phone number | Required and validated by selected country |
| Country | Required selection |
| Postal code | Required and matched against the selected country |
| Password | Required, minimum 8 characters |
| Confirm password | Required and must match the password |
| Gender | One option must be selected |
| Terms | Acceptance is required |

## Postal Code Formats

| Country | Format | Example |
| --- | --- | --- |
| Nigeria | 6 digits | `100001` |
| Ghana | `XX-123-1234` | `GA-183-8164` |
| South Africa | 4 digits | `2000` |
| United States | 5 digits or ZIP+4 | `12345` or `12345-6789` |
| United Kingdom | UK postcode pattern | `SW1A 1AA` |
| China | 6 digits | `100000` |
| Germany | 5 digits | `10115` |

## Tech Stack

- HTML5
- CSS3
- JavaScript ES6+
- Webpack 5
- HTML Webpack Plugin
- ESLint
- Prettier
- GitHub Pages

## Project Structure

```text
form-validation-project/
├── dist/
├── src/
│   ├── index.html
│   ├── index.js
│   ├── rules.js
│   ├── styles.css
│   ├── validators.js
│   └── highFive.svg
├── closeBtn.svg
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── webpack.config.js
├── .prettierrc
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/ChukwuebukaHenrey/form-validation-project.git
cd form-validation-project
npm install
```

### Development

```bash
npm run dev
```

Webpack starts a local server and watches source files for changes.

### Production Build

```bash
npm run build
```

Production files are generated in the `dist/` directory.

### Code Quality

Check the code with ESLint:

```bash
npm run lint
```

Format project files with Prettier:

```bash
npm run format
```

## How It Works

1. Input and change events trigger field-specific validators.
2. Native validity properties identify empty fields, invalid formats, and length errors.
3. `setCustomValidity()` supplies custom messages.
4. Inline error elements receive accessible feedback through `aria-live="polite"`.
5. Submission validates every field before the form is accepted.
6. Valid submissions open a native `<dialog>` confirmation.

## Accessibility

- Semantic fieldsets organize related controls
- Labels are associated with each input
- Errors use `aria-describedby`
- Invalid fields use `aria-invalid`
- Validation feedback is announced politely
- Native dialog elements provide keyboard focus management
- Decorative images use empty alternative text

## Deployment

The project can be deployed through GitHub Pages:

1. Run `npm run build`.
2. Deploy the contents of `dist/`.
3. Configure the repository's GitHub Pages settings.
4. Open the generated GitHub Pages URL.

## Roadmap

- Add automated unit and integration tests
- Improve support for additional countries
- Strengthen password requirements
- Add internationalization
- Connect the form to a backend API

## Contributing

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature
```

3. Commit your changes:

```bash
git commit -m "Add your feature"
```

4. Push the branch and open a pull request.

## License

This project is licensed under the ISC License.

## Author

**Chukwuebuka Henrey**

- GitHub: [@ChukwuebukaHenrey](https://github.com/ChukwuebukaHenrey)
```

