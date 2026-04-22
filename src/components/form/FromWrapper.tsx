import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { formSchema } from "../schemas/fromSchema";
import type { FormData } from "../schemas/fromSchema";

import PersonalInfo from "./PersonalInfo";
import AccountSetup from "./AccountSetUp";
import BusinessInfo from "./BusinessInfo";
import ReviewPanel from "./ReviewPanel";

export default function FormWrapper() {
  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  const {
    handleSubmit,
    reset,
    formState: { isValid },
  } = methods;

  const [showReview, setShowReview] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const onSubmit = (data: FormData) => {
    setShowReview(true);
  };

  const handleConfirm = () => {
    setConfirmed(true);
    setShowReview(false);
    reset();
  };

  return (
    <FormProvider {...methods}>
      {!confirmed && (
        <>
          <form onSubmit={handleSubmit(onSubmit)}>
            <PersonalInfo />
            <AccountSetup />
            <BusinessInfo />

            <button type="submit" disabled={!isValid}>
              Submit
            </button>
          </form>

          {showReview && (
            <div>
              <ReviewPanel />
              <button type="button" onClick={handleConfirm}>
                Confirm
              </button>
            </div>
          )}
        </>
      )}

      {confirmed && <h2>Registration Confirmed ✅</h2>}
    </FormProvider>
  );
}