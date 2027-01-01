// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as passwordRecoveryService from "@services/passwordRecoveryService";
import { usePasswordRecoveryVM } from "../passwordRecovery.viewmodel";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

describe("usePasswordRecoveryVM", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("envia o código em maiúsculas e confirma a nova senha", async () => {
    const recover = vi.spyOn(passwordRecoveryService, "recoverPassword").mockResolvedValueOnce();
    const { result } = renderHook(() => usePasswordRecoveryVM());

    await act(async () => {
      result.current.form.setValue("email", "maria@example.com");
      result.current.form.setValue("recoveryCode", "abcdef0123456789abcdef0123456789");
      result.current.form.setValue("password", "NovaSenha123");
      result.current.form.setValue("passwordConfirmation", "NovaSenha123");
      await result.current.form.trigger();
    });
    await act(async () => result.current.handleSubmit());

    expect(recover).toHaveBeenCalledWith({
      email: "maria@example.com",
      recovery_code: "ABCDEF0123456789ABCDEF0123456789",
      password: "NovaSenha123",
      password_confirmation: "NovaSenha123",
    });
    expect(result.current.isComplete).toBe(true);
  });

  it("não envia senhas diferentes", async () => {
    const recover = vi.spyOn(passwordRecoveryService, "recoverPassword");
    const { result } = renderHook(() => usePasswordRecoveryVM());

    await act(async () => {
      result.current.form.setValue("email", "maria@example.com");
      result.current.form.setValue("recoveryCode", "A".repeat(32));
      result.current.form.setValue("password", "NovaSenha123");
      result.current.form.setValue("passwordConfirmation", "OutraSenha123");
      await result.current.form.trigger();
    });
    await act(async () => result.current.handleSubmit());

    expect(recover).not.toHaveBeenCalled();
    expect(result.current.form.formState.errors.passwordConfirmation?.message).toBe(
      "validation.passwordsDoNotMatch",
    );
  });
});
