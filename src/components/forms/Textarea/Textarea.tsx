import * as React from 'react';
import { cx } from '../../../utils/cx';
import './Textarea.css';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  /** Подсказка под полем. Заменяется на error, если он задан. */
  hint?: React.ReactNode;
  /** Текст ошибки; также включает invalid-кольцо. */
  error?: React.ReactNode;
}

/** Многострочное поле с лейблом и подсказкой/ошибкой — пара к Input. Высота тянется только вниз. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, id, rows = 3, className, style, ...rest },
  ref,
) {
  const autoId = React.useId();
  const fieldId = id || autoId;
  const hintId = fieldId + '-hint';
  const hasHint = Boolean(error || hint);
  return (
    <div className="gr-field" style={style}>
      {label ? <label className="gr-field__label" htmlFor={fieldId}>{label}</label> : null}
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        className={cx('gr-textarea', Boolean(error) && 'gr-textarea--invalid', className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasHint ? hintId : undefined}
        {...rest}
      />
      {error ? (
        <span id={hintId} className="gr-field__hint gr-field__hint--error">{error}</span>
      ) : hint ? (
        <span id={hintId} className="gr-field__hint">{hint}</span>
      ) : null}
    </div>
  );
});
