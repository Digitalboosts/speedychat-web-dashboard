import { Controller, useFormContext } from 'react-hook-form';

import { Editor } from '../editor';
import { AnotherEditor } from '../editor/anotherEditor';
import { logger } from 'src/utils/logger';

// ----------------------------------------------------------------------

export function RHFEditor({ name, helperText, shouldAnimate = false, value: defaultValue, ...other }) {
  const {
    control,
    formState: { isSubmitSuccessful },
  } = useFormContext();
  const isMagicWrite = window.location.pathname.includes('magic-write');
  // logger.log('RHFEditor isMagicWrite:', isMagicWrite);
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) =>
        isMagicWrite ? (
          <Editor
            {...field}
            error={!!error}
            helperText={error?.message ?? helperText}
            resetValue={isSubmitSuccessful}
            {...other}
          />
        ) : (
          <AnotherEditor
            {...field}
            error={!!error}
            helperText={error?.message ?? helperText}
            resetValue={isSubmitSuccessful}
            shouldAnimate={shouldAnimate}
            value={defaultValue}
            {...other}
          />
        )
      }
    />
  );
}
