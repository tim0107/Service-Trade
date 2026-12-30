import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthCard from "../../../shared/components/AuthCard";
import TextInput from "../../../shared/components/TextInput";
import Button from "../../../shared/components/Button";
import { editProfileSchema, type EditProfileInput } from "../schemas";

export default function EditProfilePage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EditProfileInput>({
    resolver: zodResolver(editProfileSchema),
    mode: "onBlur",
    defaultValues: {
      name: "Tim Nguyen",
      email: "tim@test.com",
    },
  });

  function onSubmit(data: EditProfileInput) {
    console.log("update profile", data);
  }

  return (
    <AuthCard title="Edit profile">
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
        <Button type="submit" loading={isSubmitting}>
          Save changes
        </Button>
      </form>
    </AuthCard>
  );
}
