import { WarningCircle } from '@phosphor-icons/react';

/** Label, control and inline error message for one form field. */
export default function FormField({ id, label, optional, error, children }) {
  return (
    <div className={`field${error ? ' invalid' : ''}`}>
      <label className="title-4" htmlFor={id}>{label} {optional && <span className="opt">{typeof optional === 'string' ? optional : '(optional)'}</span>}</label>
      {children}
      {error && <span className="err caption-4" id={`${id}-err`}><WarningCircle size={16} aria-hidden="true" />{error}</span>}
    </div>
  );
}
