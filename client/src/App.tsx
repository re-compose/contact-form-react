import submitForm from './submitForm';

export default function App() {
  return (
    <form
      // Ignore the onSubmit prop, it's used by recompose to
      // intercept the form submit event to check your solution.
      onSubmit={submitForm}
      // TODO: Add action attribute pointing to http://localhost:3000/api/contact-form
      // TODO: Add method attribute set to "post"
    >
      <div>
        {/* TODO: Add label with htmlFor="name-input" containing text "Name" */}
        {/* TODO: Add input with id="name-input", name="name", and type="text" */}
      </div>
      <div>
        {/* TODO: Add label with htmlFor="email-input" containing text "Email" */}
        {/* TODO: Add input with id="email-input", name="email", and type="email" */}
      </div>
      <div>
        {/* TODO: Add label with htmlFor="message-input" containing text "Message" */}
        {/* TODO: Add textarea with id="message-input" and name="message" */}
      </div>
      <div>
        {/* TODO: Add button containing text "Send" */}
      </div>
    </form>
  );
}

