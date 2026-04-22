import { useFormContext } from "react-hook-form";

export default function PersonalInfo() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <h2>Personal Info</h2>

      <input {...register("firstName")} placeholder="First Name" />
      <p>{errors.firstName?.message as string}</p>

      <input {...register("lastName")} placeholder="Last Name" />
      <p>{errors.lastName?.message as string}</p>

      <input {...register("email")} placeholder="Email" />
      <p>{errors.email?.message as string}</p>

      <input {...register("phone")} placeholder="Phone" />
      <p>{errors.phone?.message as string}</p>
    </div>
  );
}