"use client";

import { Button, Input, Message } from "@/components/ui";
import { Link } from "@/shared/i18n/navigation";
import { usePasswordRecoveryVM } from "./passwordRecovery.viewmodel";

export function PasswordRecoveryView() {
  const vm = usePasswordRecoveryVM();
  const { register, formState } = vm.form;
  const errors = formState.errors;

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-1 items-center justify-center px-4 py-10">
      <section className="w-full max-w-xl rounded-[2rem] border border-border bg-card/90 p-6 shadow-xl backdrop-blur-xl md:p-8">
        <h1 className="font-heading text-2xl font-semibold text-foreground">{vm.labels.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{vm.labels.description}</p>

        {vm.serverError && (
          <Message
            className="mt-5"
            title={vm.labels.errorTitle}
            description={vm.serverError}
            variant="destructive"
          />
        )}

        {vm.isComplete ? (
          <div className="mt-6 space-y-4">
            <Message
              title={vm.labels.successTitle}
              description={vm.labels.successDescription}
              variant="success"
            />
            <Button asChild>
              <Link href="/login">{vm.labels.backToLogin}</Link>
            </Button>
          </div>
        ) : (
          <>
            <form className="mt-6 space-y-4" onSubmit={vm.handleSubmit} noValidate>
              <div className="space-y-1.5">
                <label htmlFor="recovery-email" className="text-sm font-medium">{vm.labels.emailLabel}</label>
                <Input id="recovery-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email")} />
                {errors.email?.message && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="recovery-code" className="text-sm font-medium">{vm.labels.recoveryCodeLabel}</label>
                <Input id="recovery-code" autoComplete="off" maxLength={32} spellCheck={false} aria-invalid={Boolean(errors.recoveryCode)} {...register("recoveryCode")} />
                {errors.recoveryCode?.message && <p className="text-sm text-destructive">{errors.recoveryCode.message}</p>}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="recovery-password" className="text-sm font-medium">{vm.labels.passwordLabel}</label>
                <Input id="recovery-password" type="password" autoComplete="new-password" aria-invalid={Boolean(errors.password)} {...register("password")} />
                {errors.password?.message && <p className="text-sm text-destructive">{errors.password.message}</p>}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="recovery-password-confirmation" className="text-sm font-medium">{vm.labels.passwordConfirmationLabel}</label>
                <Input id="recovery-password-confirmation" type="password" autoComplete="new-password" aria-invalid={Boolean(errors.passwordConfirmation)} {...register("passwordConfirmation")} />
                {errors.passwordConfirmation?.message && <p className="text-sm text-destructive">{errors.passwordConfirmation.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={vm.isSubmitting || !formState.isValid}>
                {vm.isSubmitting ? vm.labels.submitting : vm.labels.submit}
              </Button>
            </form>
            <Button asChild className="mt-4 w-full" variant="outline">
              <Link href="/login">{vm.labels.backToLogin}</Link>
            </Button>
          </>
        )}
      </section>
    </main>
  );
}

export default PasswordRecoveryView;
