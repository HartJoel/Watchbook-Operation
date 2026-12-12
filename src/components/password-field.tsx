import { Eye, EyeOff } from 'lucide-react';
import { forwardRef, useState } from 'react';
import { IconButton } from './icon-button';
import { TextField, type TextFieldProps } from './text-field';

export type PasswordFieldProps = Omit<TextFieldProps, 'type' | 'rightSlot'>;

/** A TextField with a show/hide toggle for its value. */
export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(props, ref) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      ref={ref}
      type={visible ? 'text' : 'password'}
      rightSlot={
        <IconButton
          icon={visible ? <EyeOff size={16} /> : <Eye size={16} />}
          label={visible ? 'Hide password' : 'Show password'}
          size={16}
          onClick={() => setVisible((v) => !v)}
        />
      }
      {...props}
    />
  );
});
