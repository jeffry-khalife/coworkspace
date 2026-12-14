export default function Button({ variant = 'primary', full = false, className = '', ...props }) {
  const classes = ['button', `button-${variant}`, full && 'full-button', className].filter(Boolean).join(' ');
  return <button className={classes} {...props} />;
}
