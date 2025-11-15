# Contact Form — Technical Description

## Metadata

- Title: Contact Form — React Forms and Form Submission
- Primary Concept: React Forms
- Difficulty: Beginner
- Estimated Duration: 1–2 hours

## Problem Statement

Building forms is a common task in Front End. In this exercise, we will build a basic "Contact Us" form, commonly seen on marketing websites for visitors to ask questions or provide feedback. The form should be implemented using React and TypeScript.

## Problem Details

1. Frontend: Form must contain a name field with proper label
2. Frontend: Form must contain an email field with proper label
3. Frontend: Form must contain a message textarea field with proper label
4. Frontend: Form must have a submit button containing the text "Send"
5. Frontend: Form must have correct action attribute pointing to the API URL
6. Frontend: Form must have correct method attribute set to "post"
7. Frontend: All form fields must have name attributes (name, email, message)
8. Frontend: Labels must be properly linked to inputs using htmlFor/id
9. Frontend: Form submission handler must be properly connected
10. There is no need to do any client-side validation on the fields

## Use Cases

### Primary Use Case

A user visits a page with a contact form. The form contains name, email, and message fields, each with a proper label. The user fills in all fields and clicks the "Send" button. The form submits to the API endpoint. If all fields are correctly filled, the user sees a success message.

### Secondary Use Cases

- User fills form and presses Enter on a field → Form submits (except in textarea which adds new line)
- User clicks on a label → Corresponding input field receives focus
- Form submission triggers → Data is sent to the API endpoint
- recompose intercepts form submission → Verifies form attributes are correct

## Constraints

### Technical Constraints

| Constraint | Value | Description |
|-----------|-------|-------------|
| Frontend Port | `5173` | Vite development server |
| Backend Port | `3000` | Express API server |
| API Prefix | `/api` | All endpoints under `/api/...` |
| Validation | Server-side only | No client-side validation required |
| UI Library | React | React 19 with TypeScript |

### Business Rules

1. Form must use React components
2. All fields must have name attributes matching API expectations: name, email, message
3. Submit button must display the text "Send"
4. Labels must be accessible and properly linked to inputs
5. Form submission handler is provided in submitForm.ts

### Focus and Limitations

- Do:
  - Focus on React form structure and JSX
  - Use semantic HTML elements in JSX
  - Ensure proper label-input associations
  - Use the provided submitForm handler
- Don't:
  - Don't add client-side validation
  - Don't modify the submitForm.ts file unnecessarily
  - Don't use external form libraries

## Input/Output Contract

### Data Format

Form data structure:

```ts
interface FormData {
  name: string;
  email: string;
  message: string;
}
```

### API Endpoint

- Method: POST  
  Path: `http://localhost:3000/api/contact-form`  
  Headers: `Content-Type: application/json`  
  Request Body:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello, I have a question..."
  }
  ```
  Success (200):
  ```json
  {
    "success": true,
    "message": "Form submitted successfully!"
  }
  ```
  Error (400/500):
  ```json
  {
    "success": false,
    "error": "All fields are required"
  }
  ```

## Test Data

No external dataset is used. The form accepts user input for:
- name: string
- email: string
- message: string

## Project Structure

```
contact-form/
├── client/                 # Frontend React application
│   └── src/{App.tsx,submitForm.ts,main.tsx}
├── docs/                   # Description & solution
└── tests/                  # Not included for this composition
```

## Provided Assets

- React component template in `client/src/App.tsx`
- Form submission handler in `client/src/submitForm.ts`
- CSS styles in `client/src/styles.css`
- TypeScript configuration
- Express server in `server/` (read-only, for running and testing purposes)

## Requirements Checklist

### Frontend Requirements
- [ ] Form contains name field with proper label
- [ ] Form contains email field with proper label
- [ ] Form contains message textarea with proper label
- [ ] Submit button contains the text "Send"
- [ ] Form has correct action attribute
- [ ] Form has correct method attribute
- [ ] All form fields have name attributes
- [ ] Labels are properly linked to inputs
- [ ] Form submission handler is connected
- [ ] Type checks pass

## Examples

### Example 1: Successful Form Submission

**Input:**  
User fills in:
- Name: "John Doe"
- Email: "john@example.com"
- Message: "Hello, I have a question about your services."

**Process:**  
1. User clicks "Send" button
2. React form submission handler is called
3. Form data is sent to the API endpoint
4. recompose intercepts and verifies form attributes

**Output:**  
Success alert is displayed if all fields are correctly filled

### Example 2: Label-Input Association

**Input:**  
User clicks on the "Name" label

**Process:**  
1. Label has `htmlFor="name-input"`
2. Input has `id="name-input"`
3. Browser focuses the corresponding input field

**Output:**  
Name input field receives focus

## Key Concepts to Understand

1. **React Forms** — Using form elements in JSX
2. **Form Submission** — Handling form submission with onSubmit handler
3. **Label-Input Association** — Using `htmlFor` and `id` to link labels to inputs
4. **TypeScript** — Typing form events and handlers

## Acceptance Criteria

Your solution is complete when:
1. Core functionality works end-to-end without errors
2. All required fields are present with proper labels
3. Form action and method are correctly set
4. Labels are properly associated with inputs
5. Form can be submitted
6. No console errors; `npm run typecheck` passes
7. All tests pass

## Success Signals

- On page load, form displays with all required fields
- Clicking a label focuses the corresponding input
- Filling form and clicking "Send" submits the form
- Form action and method are verified by recompose interception
- No TypeScript or JavaScript errors

## Hints

Offer layered nudges to help learners get unstuck:

- Start by adding the form fields (name, email, message) inside the `<form>` element in App.tsx
- Add `action` and `method` attributes to the `<form>` element
- Use `<label>` elements with `htmlFor` attributes linked to input `id` attributes
- Ensure all inputs have `name` attributes matching the API expected fields
- Use `<textarea>` for the message field since it can be long
- Connect the `onSubmit` handler to the form element

## Performance Notes

- React handles form submission efficiently
- No additional state management required for basic form
- Form validation can be added later if needed

## Next Steps After Completion

Suggest natural follow-ups that deepen the concept:

- Add controlled components with useState
- Add form validation with error messages
- Style the form with CSS for better UX
- Add loading states during submission
- Add success/error message display

