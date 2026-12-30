import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import AuthCard from "../../../shared/components/AuthCard";
import TextInput from "../../../shared/components/TextInput";
import Button from "../../../shared/components/Button";
import { registerSchema, type RegisterInput } from "../schemas";

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });

  function onSubmit(data: RegisterInput) {
    console.log("register", data);
  }

  return (
    <AuthCard title="Create account">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextInput
          label="Name"
          error={errors.name?.message}
          {...register("name")}
        />
        <TextInput
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <TextInput
          label="Password"
          type="password"
          error={errors.password?.message}
          {...register("password")}
        />
        <TextInput
          label="Confirm password"
          type="password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <Button type="submit" loading={isSubmitting}>
          Register
        </Button>
      </form>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthCard>
  );
}
