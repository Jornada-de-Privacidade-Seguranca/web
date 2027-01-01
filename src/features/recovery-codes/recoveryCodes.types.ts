export interface RecoveryCodesLabels {
  title: string;
  description: string;
  currentPasswordLabel: string;
  generate: string;
  generating: string;
  warning: string;
  codesTitle: string;
  copyAll: string;
  copied: string;
  copyFailed: string;
  issueFailed: string;
}

export interface RecoveryCodesViewModelReturn {
  labels: RecoveryCodesLabels;
  codes: string[] | null;
  currentPassword: string;
  isSubmitting: boolean;
  error: string | null;
  copied: boolean;
  onPasswordChange: (value: string) => void;
  onIssue: () => Promise<void>;
  onCopy: () => Promise<void>;
}
