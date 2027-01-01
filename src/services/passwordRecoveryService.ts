import { apiRequest } from "@services/httpClient";

export interface PasswordRecoveryPayload {
  email: string;
  recovery_code: string;
  password: string;
  password_confirmation: string;
}

export async function issuePasswordRecoveryCodes(
  currentPassword: string,
): Promise<string[]> {
  const response = await apiRequest<{ recovery_codes: string[] }>(
    "/auth/recovery-codes",
    { method: "post", data: { current_password: currentPassword }, withCsrf: true },
    "Não foi possível gerar os códigos de recuperação.",
  );
  return response.recovery_codes;
}

export async function recoverPassword(
  payload: PasswordRecoveryPayload,
): Promise<void> {
  await apiRequest<null>(
    "/auth/password-recovery",
    { method: "post", data: payload },
    "Não foi possível redefinir a senha.",
  );
}
