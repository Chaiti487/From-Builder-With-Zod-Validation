import { useFormContext } from "react-hook-form";

export default function BusinessInfo() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <h2>Business Info</h2>

      <input {...register("companyName")} placeholder="Company Name" />
      <p>{errors.companyName?.message as string}</p>

      <select {...register("companySize")}>
        <option value="">Select Size</option>
        <option value="solo">Solo</option>
        <option value="2-10">2-10</option>
        <option value="11-50">11-50</option>
        <option value="51+">51+</option>
      </select>
      <p>{errors.companySize?.message as string}</p>


      <input {...register("website")} placeholder="Website" />
      <p>{errors.website?.message as string}</p>
    </div>
  );
}