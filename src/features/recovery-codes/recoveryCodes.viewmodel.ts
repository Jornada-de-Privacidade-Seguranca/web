"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ApiRequestError } from "@services/httpClient";
import { issuePasswordRecoveryCodes } from "@services/passwordRecoveryService";
import type { RecoveryCodesViewModelReturn } from "./recoveryCodes.types";

export function useRecoveryCodesVM(): RecoveryCodesViewModelReturn {
  const t = useTranslations("profile.recoveryCodes");
  const [currentPassword, setCurrentPassword] = useState("");
  const [codes, setCodes] = useState<string[] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function onIssue() {
    setError(null);
    setCopied(false);
    setIsSubmitting(true);
    try {
      const nextCodes = await issuePasswordRecoveryCodes(currentPassword);
      setCodes(nextCodes);
      setCurrentPassword("");
    } catch (err: unknown) {
      setError(err instanceof ApiRequestError ? err.message : t("issueFailed"));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onCopy() {
    if (!codes) return;
    setError(null);
    try {
      await navigator.clipboard.writeText(codes.join("\n"));
      setCopied(true);
    } catch {
      setCopied(false);
      setError(t("copyFailed"));
    }
  }

  return {
    labels: {
      title: t("title"),
      description: t("description"),
      currentPasswordLabel: t("currentPasswordLabel"),
      generate: t("generate"),
      generating: t("generating"),
      warning: t("warning"),
      codesTitle: t("codesTitle"),
      copyAll: t("copyAll"),
      copied: t("copied"),
      copyFailed: t("copyFailed"),
      issueFailed: t("issueFailed"),
    },
    codes,
    currentPassword,
    isSubmitting,
    error,
    copied,
    onPasswordChange: setCurrentPassword,
    onIssue,
    onCopy,
  };
}
