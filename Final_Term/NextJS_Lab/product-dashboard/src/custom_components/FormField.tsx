type FormFieldProps = {
  label: string;
  // The name is also used as the id, so the label is connected to the input.
  name: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  type?: 'text' | 'number';
  step?: string;
  placeholder?: string;
  // true gives the input a red border.
  invalid?: boolean;
};

// One label with one input. Every form in the app uses it.
export default function FormField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  step,
  placeholder,
  invalid = false,
}: FormFieldProps) {
  return (
    <div className="flex flex-1 flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        step={step}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={invalid}
        className={`rounded-lg border bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:ring-2 focus:outline-hidden dark:bg-slate-900 ${
          invalid
            ? 'border-red-500 focus:ring-red-500'
            : 'border-slate-300 focus:ring-brand dark:border-slate-600'
        }`}
      />
    </div>
  );
}
