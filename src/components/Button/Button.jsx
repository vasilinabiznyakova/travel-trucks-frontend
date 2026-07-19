import clsx from 'clsx';
import css from './Button.module.css';

export default function Button({
  as: Component = 'button',
  children,
  className,
  variant = 'primary',
  type = 'button',
  ...props
}) {
  const buttonProps = Component === 'button' ? { type } : {};

  return (
    <Component
      className={clsx(css.button, css[variant], className)}
      {...buttonProps}
      {...props}
    >
      {children}
    </Component>
  );
}
