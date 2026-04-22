import { useFormContext } from "react-hook-form";

export default function AccountSetup() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <h2>Account Setup</h2>

      <input {...register("username")} placeholder="Username" />
      <p>{errors.username?.message as string}</p>

      <input type="password" {...register("password")} placeholder="Password" />
      <p>{errors.password?.message as string}</p>

      <input
        type="password"
        {...register("confirmPassword")}
        placeholder="Confirm Password"
      />
      <p>{errors.confirmPassword?.message as string}</p>
    </div>
  );
}