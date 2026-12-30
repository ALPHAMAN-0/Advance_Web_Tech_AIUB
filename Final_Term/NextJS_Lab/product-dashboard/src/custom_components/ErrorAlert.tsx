type ErrorAlertProps = {
  messages: string[];
};

// Shows the error messages of a failed request. Shows nothing when the list is empty.
export default function ErrorAlert({ messages }: ErrorAlertProps) {
  if (messages.length === 0) return null;

  return (
    <div className="error-box" role="alert">
      <ul>
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  );
}
