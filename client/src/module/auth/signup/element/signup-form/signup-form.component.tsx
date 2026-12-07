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
import { PasswordRequirementComponent } from "../password-requirement";
import { SignupFormService } from "./signup-form.service";

// component
export const SignupFormComponent = () => {
  const thisService = SignupFormService();

  const {
    passwordRules,
    onSubmit,
    isPending,
    isEmailAlreadyExistsError,
    error,
  } = thisService;

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  // return
  return (
    <>
      <form
        onSubmit={onSubmit}
        autoComplete="off"
        className="flex flex-col gap-5"
      >
        <Controller
          control={thisService.control}
          name="name"
          render={({ field, fieldState }) => (
            <TextField isInvalid={fieldState.invalid}>
              <Label className="text-base">{m.signup_form_name_label()}</Label>

              <Input
                {...field}
                placeholder={m.signup_form_name_placeholder()}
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

        <div>
          <Controller
            control={thisService.control}
            name="password"
            render={({ field, fieldState }) => (
              <TextField isInvalid={fieldState.invalid}>
                <Label className="text-base">
                  {m.signup_form_password_label()}
                </Label>

                <div className="relative">
                  <Input
                    {...field}
                    placeholder={m.signup_form_password_placeholder()}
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
                    {isPasswordVisible ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                <FieldError>{fieldState.error?.message}</FieldError>
              </TextField>
            )}
          />
          <div className="mt-2 flex flex-col gap-1 pl-3">
            <PasswordRequirementComponent
              isValid={passwordRules.minLength}
              label={m.signup_form_password_requirements_min_length()}
            />

            <PasswordRequirementComponent
              isValid={passwordRules.hasNumber}
              label={m.signup_form_password_requirements_has_number()}
            />

            <PasswordRequirementComponent
              isValid={passwordRules.hasUppercase}
              label={m.signup_form_password_requirements_has_uppercase()}
            />
          </div>{" "}
        </div>

        <Controller
          control={thisService.control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <TextField isInvalid={fieldState.invalid}>
              <Label className="text-base">
                {m.signup_form_confirm_password_label()}
              </Label>

              <div className="relative">
                <Input
                  {...field}
                  placeholder={m.signup_form_confirm_password_placeholder()}
                  type={isConfirmPasswordVisible ? "text" : "password"}
                  className="w-full pr-10"
                  autoComplete="new-password"
                  autoCorrect="off"
                  spellCheck={false}
                />

                <button
                  type="button"
                  onClick={() => setIsConfirmPasswordVisible((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {isConfirmPasswordVisible ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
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
          isPending={isPending}
        >
          {m.signup_form_submit_button_label()}
        </Button>
      </form>

      {isEmailAlreadyExistsError && (
        <Alert
          status="danger"
          className="bg-danger-soft text-danger rounded-sm"
        >
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>
              {m.signup_error_email_already_exists_title()}
            </Alert.Title>
            <Alert.Description>
              {m.signup_error_email_already_exists_description()}
            </Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      {error && (
        <Alert
          status="danger"
          className="bg-danger-soft text-danger rounded-sm"
        >
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{m.common_error_title()}</Alert.Title>
            <Alert.Description>
              {m.common_error_description()}
            </Alert.Description>
          </Alert.Content>
        </Alert>
      )}
    </>
  );
};
