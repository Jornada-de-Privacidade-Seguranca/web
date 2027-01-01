// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as passwordRecoveryService from "@services/passwordRecoveryService";
import { useRecoveryCodesVM } from "../recoveryCodes.viewmodel";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

describe("useRecoveryCodesVM", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("exibe os códigos após reautenticação e copia o conjunto sem persistir no navegador", async () => {
    const codes = Array.from({ length: 10 }, (_, index) => String(index).padStart(32, "0"));
    const issue = vi.spyOn(passwordRecoveryService, "issuePasswordRecoveryCodes").mockResolvedValueOnce(codes);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const { result } = renderHook(() => useRecoveryCodesVM());

    act(() => result.current.onPasswordChange("CurrentPassword123"));
    await act(async () => result.current.onIssue());
    await act(async () => result.current.onCopy());

    expect(issue).toHaveBeenCalledWith("CurrentPassword123");
    expect(result.current.codes).toEqual(codes);
    expect(writeText).toHaveBeenCalledWith(codes.join("\n"));
    expect(result.current.copied).toBe(true);
    expect(localStorage.length).toBe(0);
  });
});
