"use client";

import * as React from "react";
import {
  AccountLockedCard,
  BiometricPromptBody,
  BotCheckSlider,
  DeviceTrustPrompt,
  LoginAttemptRow,
  MagicLinkSentCard,
  PasskeyPromptCard,
  PasswordStrengthMeter,
  RecoveryCodesList,
  ResendCodeInput,
  SessionTimeoutWarning,
  SocialLoginStack,
} from "@goatui/react";

/* Live demos for the authentication and security extras set (worker C).
   Separate file so parallel workers never collide on demos.tsx. */
export function AuthDemosAu() {
  const [password, setPassword] = React.useState("Abcdef1!");

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-5">
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-label="Demo password"
          className="mb-3 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
        />
        <PasswordStrengthMeter password={password} />
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <ResendCodeInput destination="bandi@example.com" onResend={() => {}} />
      </div>
      <PasskeyPromptCard onContinue={() => {}} onSkip={() => {}} />
      <SocialLoginStack onProvider={() => {}} dividerLabel="or continue with email" />
      <MagicLinkSentCard onResend={() => {}} onChangeEmail={() => {}} />
      <DeviceTrustPrompt onTrust={() => {}} onDeny={() => {}} onNotNow={() => {}} />
      <RecoveryCodesList onCopy={() => {}} onDownload={() => {}} />
      <LoginAttemptRow onConfirmMe={() => {}} onSecureAccount={() => {}} />
      <div className="rounded-xl border border-border bg-card p-5">
        <SessionTimeoutWarning secondsLeft={45} onStaySignedIn={() => {}} onSignOut={() => {}} />
      </div>
      <div className="rounded-xl border border-border bg-card p-2">
        <BiometricPromptBody onBiometric={() => {}} onFallback={() => {}} />
      </div>
      <BotCheckSlider onVerified={() => {}} />
      <AccountLockedCard onRetry={() => {}} supportHref="#" />
    </div>
  );
}
