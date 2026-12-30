type ErrorAlertProps = {
  messages: string[];
};

// A red box with the error messages of a failed request.
// It shows nothing when the list is empty.
export default function ErrorAlert({ messages }: ErrorAlertProps) {
  if (messages.length === 0) return null;

  return (
    <div
      role="alert"
      className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
    >
      <ul className="space-y-1">
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  );
}
