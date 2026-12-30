import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import AuthCard from "../../../shared/components/AuthCard";
import TextInput from "../../../shared/components/TextInput";
import Button from "../../../shared/components/Button";
import { loginSchema, type LoginInput } from "../schemas";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  function onSubmit(data: LoginInput) {
    console.log("login", data);
  }

  return (
    <AuthCard title="Log in">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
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
        <Button type="submit" loading={isSubmitting}>
          Log in
        </Button>
      </form>
      <p>
        No account? <Link to="/register">Register</Link>
      </p>

      <div
        style={{ marginTop: 24, borderTop: "1px solid #ddd", paddingTop: 12 }}
      >
        <p style={{ fontSize: 12, color: "#888" }}>Dev links — remove later</p>
        <p>
          <Link to="/profile">Profile</Link>
          {" · "}
          <Link to="/profile/edit">Edit profile</Link>
          {" · "}
          <Link to="/profile/password">Change password</Link>
        </p>
      </div>
    </AuthCard>
  );
}
