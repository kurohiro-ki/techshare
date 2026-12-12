import { Link } from 'react-router-dom';

export function Button({ to, variant = 'primary', type = 'button', ...props }) {
  const className = `button button--${variant}`;
  if (to) return <Link className={className} to={to} {...props} />;
  return <button className={className} type={type} {...props} />;
}
