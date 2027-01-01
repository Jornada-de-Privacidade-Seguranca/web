"use client";

import { Button, Input, Message } from "@/components/ui";
import { useRecoveryCodesVM } from "./recoveryCodes.viewmodel";

export function RecoveryCodesPanel() {
  const vm = useRecoveryCodesVM();

  return (
    <section
      aria-labelledby="recovery-codes-heading"
      className="rounded-[2rem] border border-border bg-card/80 p-6 shadow-sm backdrop-blur-xl md:p-8"
    >
      <h2
        id="recovery-codes-heading"
        className="font-heading text-xl font-semibold text-foreground"
      >
        {vm.labels.title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{vm.labels.description}</p>
      <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">{vm.labels.warning}</p>

      {vm.error && (
        <Message
          className="mt-4"
          title={vm.labels.issueFailed}
          description={vm.error}
          variant="destructive"
        />
      )}

      <form
        className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          void vm.onIssue();
        }}
      >
        <div className="flex-1 space-y-1.5">
          <label htmlFor="recovery-current-password" className="text-sm font-medium">
            {vm.labels.currentPasswordLabel}
          </label>
          <Input
            id="recovery-current-password"
            type="password"
            autoComplete="current-password"
            value={vm.currentPassword}
            onChange={(event) => vm.onPasswordChange(event.target.value)}
            required
          />
        </div>
        <Button type="submit" disabled={vm.isSubmitting || !vm.currentPassword}>
          {vm.isSubmitting ? vm.labels.generating : vm.labels.generate}
        </Button>
      </form>

      {vm.codes && (
        <div className="mt-6 rounded-2xl border border-border bg-background/50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold text-foreground">{vm.labels.codesTitle}</h3>
            <Button type="button" variant="outline" onClick={() => void vm.onCopy()}>
              {vm.copied ? vm.labels.copied : vm.labels.copyAll}
            </Button>
          </div>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {vm.codes.map((code, index) => (
              <li key={`${index}-${code}`} className="rounded-lg border border-border px-3 py-2">
                <span className="mr-3 text-xs text-muted-foreground">{index + 1}.</span>
                <code className="break-all text-sm text-foreground">{code}</code>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

export default RecoveryCodesPanel;
