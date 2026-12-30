import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthCard from "../../../shared/components/AuthCard";
import TextInput from "../../../shared/components/TextInput";
import Button from "../../../shared/components/Button";
import { changePasswordSchema, type ChangePasswordInput } from "../schemas";

export default function ChangePasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onBlur",
  });

  function onSubmit(data: ChangePasswordInput) {
    console.log("change password", data);
  }

  return (
    <AuthCard title="Change password">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextInput
          label="Current password"
          type="password"
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />
        <TextInput
          label="New password"
          type="password"
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />
        <TextInput
          label="Confirm new password"
          type="password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <Button type="submit" loading={isSubmitting}>
          Update password
        </Button>
      </form>
    </AuthCard>
  );
}
