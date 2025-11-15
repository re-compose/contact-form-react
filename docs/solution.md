# Contact Form — Solution Guide

Let's walk through a clear, practical approach to implement the contact form using React and TypeScript. We will build using React components and form elements, keeping things simple and accessible.

## Table of Contents

1. The Big Picture
2. Approach Overview
3. Architecture Flow
4. Step 1: Understanding the React Component Structure
5. Step 2: Adding Form Attributes
6. Step 3: Creating Form Fields
7. Step 4: Adding Labels
8. Step 5: Adding the Submit Button
9. Step 6: Connecting the Submission Handler
10. Complete Implementation View
11. Testing Your Solution
12. Common Pitfalls
13. Summary and Next Steps

---

## The Big Picture

The contact form allows users to submit their name, email, and message to an API endpoint. The form is built using React components and JSX. When the user clicks "Send", the form's onSubmit handler is triggered, which processes the form data and sends it to the API endpoint. recompose intercepts the submission to verify the form attributes are correct.

---

## Approach Overview

Break the solution into layers:

### Layer 1: Form Container
Purpose: Create the form element with proper attributes in JSX.  
Analogy: Setting up a mailbox with the correct address and delivery method.

### Layer 2: Form Fields
Purpose: Add input fields for name, email, and message using JSX.  
Analogy: Adding slots for different types of mail (letters, packages, etc.).

### Layer 3: Labels
Purpose: Provide accessible labels for each field in JSX.  
Analogy: Clear signage indicating what goes in each slot.

### Layer 4: Submit Button
Purpose: Add a button to trigger form submission.  
Analogy: A button to send the mail.

### Layer 5: Submission Handler
Purpose: Connect the form to the submission handler.  
Analogy: Connecting the mailbox to the postal service.

---

## Architecture Flow

```
User fills form fields
    ↓
User clicks "Send" button
    ↓
React onSubmit handler fires
    ↓
submitForm function processes form data
    ↓
Form data sent to API endpoint
    ↓
recompose intercepts to verify attributes
    ↓
API processes request
    ↓
Success message displayed
```

---

## Step 1: Understanding the React Component Structure

The form should be implemented in the `App.tsx` component. The component should return JSX containing a `<form>` element with all the required fields.

---

## Step 2: Adding Form Attributes

Set the form's `action`, `method`, and `onSubmit` attributes in JSX:

```tsx
<form
  onSubmit={submitForm}
  action="http://localhost:3000/api/contact-form"
  method="post"
>
  {/* Form fields go here */}
</form>
```

Note: The `onSubmit` prop is used by recompose to intercept the form submit event to check your solution.

---

## Step 3: Creating Form Fields

Add the three required fields using JSX:

1. **Name field**: A text input
2. **Email field**: An email input (for basic browser validation)
3. **Message field**: A textarea (since messages can be long)

Each field needs:
- An `id` attribute (for label association)
- A `name` attribute (for form data collection)
- The appropriate `type` attribute

```tsx
<input id="name-input" name="name" type="text" />
<input id="email-input" name="email" type="email" />
<textarea id="message-input" name="message"></textarea>
```

---

## Step 4: Adding Labels

Add `<label>` elements for each field. Labels should:
- Have a `htmlFor` attribute matching the input's `id`
- Contain descriptive text
- Be placed before or near their corresponding input

```tsx
<label htmlFor="name-input">Name</label>
<input id="name-input" name="name" type="text" />

<label htmlFor="email-input">Email</label>
<input id="email-input" name="email" type="email" />

<label htmlFor="message-input">Message</label>
<textarea id="message-input" name="message"></textarea>
```

---

## Step 5: Adding the Submit Button

Add a submit button with the text "Send". The button should be inside the form:

```tsx
<button>Send</button>
```

By default, buttons inside forms have `type="submit"`, so this will trigger form submission when clicked.

---

## Step 6: Connecting the Submission Handler

Import and use the `submitForm` function from `submitForm.ts`:

```tsx
import submitForm from './submitForm';

export default function App() {
  return (
    <form
      onSubmit={submitForm}
      action="http://localhost:3000/api/contact-form"
      method="post"
    >
      {/* Form fields */}
    </form>
  );
}
```

---

## Complete Implementation View

Here's the complete `App.tsx` component:

```tsx
import submitForm from './submitForm';

export default function App() {
  return (
    <form
      // Ignore the onSubmit prop, it's used by recompose to
      // intercept the form submit event to check your solution.
      onSubmit={submitForm}
      action="http://localhost:3000/api/contact-form"
      method="post"
    >
      <div>
        <label htmlFor="name-input">Name</label>
        <input id="name-input" name="name" type="text" />
      </div>
      <div>
        <label htmlFor="email-input">Email</label>
        <input id="email-input" name="email" type="email" />
      </div>
      <div>
        <label htmlFor="message-input">Message</label>
        <textarea id="message-input" name="message"></textarea>
      </div>
      <div>
        <button>Send</button>
      </div>
    </form>
  );
}
```

---

## Testing Your Solution

### Manual Testing

1. Open the page in a browser (`http://localhost:5173`)
2. Verify all three fields are present (name, email, message)
3. Verify labels are visible and properly positioned
4. Click on a label and verify the corresponding input receives focus
5. Fill in the form fields
6. Click "Send" button
7. Verify form submission (recompose will intercept to verify attributes)
8. Check browser console for errors

### Automated Testing

Run the test suite:
```bash
npm run test
```

The tests verify:
- All required fields are present
- Form has correct action and method attributes
- Labels are properly associated with inputs
- Submit button contains "Send" text
- Form structure is correct

### Type Checking

Run TypeScript type checks:
```bash
npm run typecheck
```

---

## Common Pitfalls

1. **Missing form attributes**
   - Solution: Ensure `action`, `method`, and `onSubmit` are set on the `<form>` element

2. **Incorrect field names**
   - Solution: Use `name="name"`, `name="email"`, and `name="message"` exactly as expected by the API

3. **Labels not linked to inputs**
   - Solution: Use `htmlFor` on labels matching the `id` on inputs

4. **Using wrong input type**
   - Solution: Use `type="text"` for name, `type="email"` for email, and `<textarea>` for message

5. **Submit button text incorrect**
   - Solution: Button should contain exactly "Send"

6. **Missing name attributes**
   - Solution: All form fields must have `name` attributes for data collection

7. **Not importing submitForm**
   - Solution: Import `submitForm` from `'./submitForm'` at the top of `App.tsx`

8. **TypeScript errors**
   - Solution: Ensure all JSX attributes are properly typed and match React's expectations

---

## Summary and Next Steps

You've built a functional contact form that:
- Uses React components and JSX
- Has proper form structure with action, method, and onSubmit
- Includes accessible labels linked to inputs
- Submits data to the API endpoint

Next steps to explore:
- Add controlled components with useState for form state
- Add form validation with error messages
- Style the form with CSS for better UX
- Add loading states during submission
- Add success/error message display

---

_Good luck with your implementation!_

