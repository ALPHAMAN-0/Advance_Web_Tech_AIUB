// The three looks a button can have.
const variants = {
  primary: 'bg-brand text-white enabled:hover:bg-brand-dark',
  secondary:
    'border border-slate-300 bg-white text-slate-800 enabled:hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:enabled:hover:bg-slate-700',
  danger: 'bg-red-600 text-white enabled:hover:bg-red-700',
};

// Besides "variant", the Button takes every normal button prop
// (onClick, disabled, type, aria-label ...). They are passed on with {...props}.
type ButtonProps = React.ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'danger';
};

// One button component for the whole app.
export default function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-slate-900 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
