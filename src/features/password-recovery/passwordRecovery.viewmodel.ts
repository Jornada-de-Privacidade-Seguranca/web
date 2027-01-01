"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { ApiRequestError } from "@services/httpClient";
import { recoverPassword } from "@services/passwordRecoveryService";
import type {
  PasswordRecoveryFormValues,
  PasswordRecoveryViewModelReturn,
} from "./passwordRecovery.types";

export function usePasswordRecoveryVM(): PasswordRecoveryViewModelReturn {
  const t = useTranslations("passwordRecovery");
  const [isComplete, setIsComplete] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const labels: PasswordRecoveryViewModelReturn["labels"] = {
    title: t("title"),
    description: t("description"),
    emailLabel: t("emailLabel"),
    recoveryCodeLabel: t("recoveryCodeLabel"),
    passwordLabel: t("passwordLabel"),
    passwordConfirmationLabel: t("passwordConfirmationLabel"),
    submit: t("submit"),
    submitting: t("submitting"),
    successTitle: t("successTitle"),
    successDescription: t("successDescription"),
    backToLogin: t("backToLogin"),
    errorTitle: t("errorTitle"),
    genericError: t("genericError"),
    validation: {
      emailRequired: t("validation.emailRequired"),
      emailInvalid: t("validation.emailInvalid"),
      codeRequired: t("validation.codeRequired"),
      passwordRequired: t("validation.passwordRequired"),
      passwordLength: t("validation.passwordLength"),
      passwordsDoNotMatch: t("validation.passwordsDoNotMatch"),
    },
  };

  const schema = z
    .object({
      email: z.string().trim().min(1, labels.validation.emailRequired).email(labels.validation.emailInvalid),
      recoveryCode: z.string().trim().length(32, labels.validation.codeRequired).regex(/^[A-Fa-f0-9]{32}$/, labels.validation.codeRequired),
      password: z.string().min(1, labels.validation.passwordRequired).min(8, labels.validation.passwordLength).max(100, labels.validation.passwordLength),
      passwordConfirmation: z.string().min(1, labels.validation.passwordRequired),
    })
    .superRefine((values, context) => {
      if (values.password !== values.passwordConfirmation) {
        context.addIssue({
          code: "custom",
          path: ["passwordConfirmation"],
          message: labels.validation.passwordsDoNotMatch,
        });
      }
    });

  const form = useForm<PasswordRecoveryFormValues>({
    resolver: zodResolver(schema) as Resolver<PasswordRecoveryFormValues>,
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: { email: "", recoveryCode: "", password: "", passwordConfirmation: "" },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    try {
      await recoverPassword({
        email: values.email.trim(),
        recovery_code: values.recoveryCode.trim().toUpperCase(),
        password: values.password,
        password_confirmation: values.passwordConfirmation,
      });
      setIsComplete(true);
    } catch (err: unknown) {
      setServerError(err instanceof ApiRequestError ? err.message : labels.genericError);
    }
  });

  return {
    form,
    labels,
    isSubmitting: form.formState.isSubmitting,
    isComplete,
    serverError,
    handleSubmit,
  };
}
