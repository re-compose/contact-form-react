# Contact Form — React Forms and Form Submission

Welcome to your next composition! I'm your mentor, and I'll guide you step-by-step to learn React forms and form submission with a modern TypeScript setup.

Difficulty: Beginner  
Estimated time: 1–2 hours

## Summary

Build a basic "Contact Us" form using React and TypeScript. Master form elements, controlled components, and understand how React handles form submission. Perfect for understanding React form patterns and accessibility.

## What is a Contact Form?

A contact form is a common UI pattern found on marketing websites that allows visitors to ask questions or provide feedback. It typically includes fields for name, email, and a message. Think of it like a digital mailbox where visitors can drop off their inquiries.

**Why Contact Forms Matter:**
- They're one of the most common patterns in web development
- Understanding React forms is fundamental to building interactive UIs
- They teach you about controlled components, form handling, and accessibility
- Forms are essential for user interaction in modern web applications

## Learning Outcomes

- Understand React form components and JSX
- Implement proper form structure with labels and inputs
- Use form submission handlers in React
- Understand the relationship between form action, method, and submission
- Build accessible forms with proper label-input associations

## Prerequisites

- Node.js 18+ installed
- Basic knowledge of React and TypeScript
- Comfort with the terminal and `npm`
- Understanding of JSX and React components

## Before You Begin (Environment Checklist)

- `npm --version` works
- Port available: 5173 (Vite dev server)
- Git configured (`git --version`)
- Editor with TypeScript and ESLint plugins

---

## Getting Started

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Start the app

- Full-stack (client + server):
  - Terminal A (server): `npm run server` → should start on `http://localhost:3000`
  - Terminal B (client): `npm run dev` → open `http://localhost:5173`

- Frontend-only:
  - `npm run dev` → open `http://localhost:5173`

- Backend-only:
  - `npm run server` → API on `http://localhost:3000`

**Note:** The server code in `server/` is provided for running and testing purposes only. You should not modify it. Focus on implementing the form in `client/src/App.tsx`.

### Step 3: Run tests

- Unit/Integration (Jest):
  ```bash
  npm run test
  ```
- Watch mode:
  ```bash
  npm run test:watch
  ```

### Step 4: Format and lint

```bash
npm run format
npm run lint
```

---

## Standard Ports and Endpoints

- Frontend (Vite): `http://localhost:5173`
- Backend (Express): `http://localhost:3000`
- All API routes prefixed with `/api` (RESTful). Example:
  - `POST /api/contact-form`

---

## Project Structure

```
contact-form/
├── client/              # React + TypeScript frontend
│   ├── index.html
│   └── src/
│       ├── App.tsx
│       ├── submitForm.ts
│       ├── main.tsx
│       └── setupTests.ts
├── server/              # Express + TypeScript backend (read-only, for testing)
│   ├── index.ts         # Server entry point
│   └── routes/          # API routes
├── docs/{description.md,solution.md}
├── README.md
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
├── jest.config.js
├── components.json
└── .prettierrc
```

---

## Scripts (package.json)

- `dev`: Vite dev server (client)
- `server`: Start backend (Express via `tsx`)
- `build`: `tsc -b && vite build`
- `lint`: ESLint check
- `typecheck`: TypeScript type checks
- `format`: Prettier write
- `format:check`: Prettier check
- `test`: Jest (client)
- `preview`: Vite preview (built client)

---

## Configuration Files

Included:
- `vite.config.ts` (alias `@` → `client/src`)
- `jest.config.js` (client jsdom project)
- `eslint.config.js`
- `.prettierrc`
- `tsconfig.json` (paths `@/*` → `client/src/*`)
- `components.json`

---

## Requirements Checklist

### Frontend

- [ ] Form contains name field with proper label
- [ ] Form contains email field with proper label
- [ ] Form contains message textarea with proper label
- [ ] Submit button contains the text "Send"
- [ ] Form has correct action attribute pointing to the API URL
- [ ] Form has correct method attribute set to "post"
- [ ] All form fields have name attributes (name, email, message)
- [ ] Labels are properly linked to inputs using htmlFor/id
- [ ] Form submission handler is properly connected
- [ ] No console errors; type checks pass

---

## Acceptance Criteria

Your solution is complete when:
1. ✓ Form contains all required fields (name, email, message)
2. ✓ Submit button displays "Send"
3. ✓ Form action and method are correctly set
4. ✓ Labels are properly associated with inputs
5. ✓ Form can be submitted (recompose will intercept to verify)
6. ✓ No console errors; `npm run typecheck` passes
7. ✓ Lint/format clean

---

## Grading Criteria

- Functionality: 50%
- Code Structure and Types: 20%
- Accessibility: 15%
- Testing: 10%
- Code Quality (lint/format): 5%

---

## Hints

Start simple, then refine. Layered guidance:
- First nudge: "Use the `<form>` element with `action` and `method` attributes in your React component."
- Deeper: "Add `<label>` elements with `htmlFor` attributes linked to input `id` attributes."
- Deepest: "Ensure all form fields have `name` attributes that match the API expected fields: name, email, message."

---

## Troubleshooting

- Problem: `npm install` fails  
  Solution: Ensure Node 18+ is installed and try `rm -rf node_modules && npm cache clean --force && npm install`.

- Problem: Port 5173 already in use  
  Solution: Stop the conflicting process or change the Vite port in `vite.config.ts`.

- Problem: Tests fail unexpectedly  
  Solution: Run `npm run test:watch` and read failing test expectations; ensure form attributes are correct.

- Problem: TypeScript errors  
  Solution: Run `npm run typecheck` to see specific type errors and fix them.

---

## Git Workflow

Recommended flow:
1. Create a feature branch:
   ```bash
   git checkout -b feature/contact-form
   ```
2. Commit with conventional messages:
   ```bash
   git add .
   git commit -m "feat: implement contact form"
   ```
3. Push:
   ```bash
   git push origin feature/contact-form
   ```

---

## Code Quality

- Run `npm run lint` and `npm run format` before committing
- Prefer explicit types; avoid `any`
- Organize imports: external → internal → types
- Use `@/` path aliases for internal modules

### TODO Conventions

- Use `// TODO:` (short, task-focused)
- Place inline where the change is needed
- Keep TODOs concise

---

## Key Concepts You'll Learn

- React Forms: Using form elements in JSX
- Form Submission: Handling form submission in React
- Accessibility: Proper label-input associations
- TypeScript: Typing form events and handlers

---

## Next Steps

After finishing:
- Add controlled components with useState
- Add form validation
- Style the form with CSS
- Add loading states during submission

---

_Good luck, and happy building!_

