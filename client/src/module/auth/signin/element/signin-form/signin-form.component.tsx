"use client";

import * as m from "@/paraglide/messages";
import {
  Alert,
  Button,
  FieldError,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Controller } from "react-hook-form";
import { VerifyEmailError } from "../verify-email-error";
import { SigninFormService } from "./signin-form.service";

// component
export const SigninFormComponent = () => {
  const thisService = SigninFormService();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // return
  return (
    <>
      <form
        onSubmit={thisService.onSubmit}
        autoComplete="off"
        className="flex flex-col gap-5"
      >
        <Controller
          control={thisService.control}
          name="email"
          render={({ field, fieldState }) => (
            <TextField isInvalid={fieldState.invalid}>
              <Label className="text-base">{m.signin_form_email_label()}</Label>

              <Input
                {...field}
                placeholder={m.signin_form_email_placeholder()}
                type="email"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
              />

              <FieldError>{fieldState.error?.message}</FieldError>
            </TextField>
          )}
        />

        <Controller
          control={thisService.control}
          name="password"
          render={({ field, fieldState }) => (
            <TextField isInvalid={fieldState.invalid}>
              <Label className="text-base">
                {m.signin_form_password_label()}
              </Label>

              <div className="relative">
                <Input
                  {...field}
                  placeholder={m.signin_form_password_placeholder()}
                  type={isPasswordVisible ? "text" : "password"}
                  className="w-full pr-10"
                  autoComplete="new-password"
                  autoCorrect="off"
                  spellCheck={false}
                />

                <button
                  type="button"
                  onClick={() => setIsPasswordVisible((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <FieldError>{fieldState.error?.message}</FieldError>
            </TextField>
          )}
        />

        <Button
          type="submit"
          fullWidth
          className="bg-primary text-white hover:bg-primary-hover rounded-sm"
          size="lg"
          isPending={thisService.isPending}
        >
          {m.signin_form_submit_button_label()}
        </Button>
      </form>

      {thisService.isEmailNotVerifiedError && (
        <VerifyEmailError email={thisService.email} />
      )}

      {thisService.isAuthorizedError && (
        <Alert
          status="danger"
          className="bg-danger-soft text-danger rounded-sm"
        >
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{m.signin_authorized_error_title()}</Alert.Title>
            <Alert.Description>
              {m.signin_authorized_error_description()}
            </Alert.Description>
          </Alert.Content>
        </Alert>
      )}
    </>
  );
};
