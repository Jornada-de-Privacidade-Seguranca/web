// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { PasswordRecoveryView } from "../index";

const { usePasswordRecoveryVMMock } = vi.hoisted(() => ({
  usePasswordRecoveryVMMock: vi.fn(),
}));

vi.mock("../passwordRecovery.viewmodel", () => ({
  usePasswordRecoveryVM: usePasswordRecoveryVMMock,
}));

vi.mock("@/shared/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("PasswordRecoveryView", () => {
  it("shows a link back to login while the recovery form is open", () => {
    usePasswordRecoveryVMMock.mockReturnValue({
      form: {
        register: (name: string) => ({ name }),
        formState: { errors: {}, isValid: false, isSubmitting: false },
      },
      labels: {
        title: "Recuperar senha",
        description: "Use um código offline.",
        emailLabel: "E-mail",
        recoveryCodeLabel: "Código de recuperação",
        passwordLabel: "Nova senha",
        passwordConfirmationLabel: "Confirme a nova senha",
        submit: "Redefinir senha",
        submitting: "Redefinindo…",
        successTitle: "Senha redefinida",
        successDescription: "Entre novamente.",
        backToLogin: "Voltar ao login",
        errorTitle: "Falha",
        genericError: "Tente novamente.",
        validation: {
          emailRequired: "Informe o e-mail.",
          emailInvalid: "E-mail inválido.",
          codeRequired: "Informe o código.",
          passwordRequired: "Informe a senha.",
          passwordLength: "Senha inválida.",
          passwordsDoNotMatch: "As senhas não coincidem.",
        },
      },
      isSubmitting: false,
      isComplete: false,
      serverError: null,
      handleSubmit: vi.fn(),
    });

    render(<PasswordRecoveryView />);

    expect(screen.getByRole("link", { name: "Voltar ao login" }).getAttribute("href")).toBe("/login");
  });
});
