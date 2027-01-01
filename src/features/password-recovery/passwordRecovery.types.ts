import type { UseFormReturn } from "react-hook-form";

export interface PasswordRecoveryFormValues {
  email: string;
  recoveryCode: string;
  password: string;
  passwordConfirmation: string;
}

export interface PasswordRecoveryLabels {
  title: string;
  description: string;
  emailLabel: string;
  recoveryCodeLabel: string;
  passwordLabel: string;
  passwordConfirmationLabel: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successDescription: string;
  backToLogin: string;
  errorTitle: string;
  genericError: string;
  validation: {
    emailRequired: string;
    emailInvalid: string;
    codeRequired: string;
    passwordRequired: string;
    passwordLength: string;
    passwordsDoNotMatch: string;
  };
}

export interface PasswordRecoveryViewModelReturn {
  form: UseFormReturn<PasswordRecoveryFormValues>;
  labels: PasswordRecoveryLabels;
  isSubmitting: boolean;
  isComplete: boolean;
  serverError: string | null;
  handleSubmit: (event?: React.BaseSyntheticEvent) => Promise<void>;
}
