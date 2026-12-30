import Link from 'next/link';

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
};

// A link in the brand color, used inside the pages ("View details", "Back to products" ...).
export default function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link
      href={href}
      className="font-medium text-brand underline-offset-4 hover:text-brand-dark hover:underline dark:text-blue-400 dark:hover:text-blue-300"
    >
      {children}
    </Link>
  );
}
