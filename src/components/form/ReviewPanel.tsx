import { useFormContext } from "react-hook-form";
import type { FormData } from "../schemas/fromSchema";

export default function ReviewPanel() {
  const { getValues } = useFormContext<FormData>();
  const data = getValues();

  return (
    <div>
      <h2>Review Details</h2>

      <p>First Name: {data.firstName}</p>
      <p>Last Name: {data.lastName}</p>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phone}</p>
      <p>Username: {data.username}</p>
      <p>Company Name: {data.companyName}</p>
      <p>Company Size: {data.companySize}</p>

      {data.website?.trim() && (
        <p>Website: {data.website}</p>
      )}
    </div>
  );
}