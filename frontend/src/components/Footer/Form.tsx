import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import SubmitButton from "./SubmitButton";
import { handleSubscribe } from "./actions";
import type { FooterData, FooterLocale } from "./types";

type Props = {
  isRtl: boolean;
  footer: FooterData;
  locale: FooterLocale;
};

const Form = ({ isRtl, footer, locale }: Props) => {
  const { email, required, alreadySubscribed, success } =
    locale.footer.form.validation;
  const [statusMessage, setStatusMessage] = useState<null | string>(null);

  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({
      email: Yup.string().email(email).required(required),
    }),
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: async (values, { resetForm }) => {
      const result = await handleSubscribe(values.email);
      setStatusMessage(result.message);

      if (result.message === "Success") {
        resetForm();
      }
    },
  });

  const inputClass = `w-[300px] rounded-lg bg-white/95 py-3 indent-3 text-sm text-black focus:outline-none ${
    formik.errors.email || statusMessage === alreadySubscribed
      ? "border-2 border-red-500"
      : statusMessage === success
        ? "border-2 border-green-500"
        : ""
  }`;

  return (
    <div>
      <form onSubmit={formik.handleSubmit} className="relative">
        <input
          id="email"
          name="email"
          type="email"
          placeholder={footer?.form?.placeholder}
          onChange={formik.handleChange}
          value={formik.values.email}
          className={inputClass}
        />
        <SubmitButton isRtl={isRtl} button={footer?.form?.button} />
      </form>

      {formik.errors.email ? (
        <p className="text-xs text-red-500">{formik.errors.email}</p>
      ) : statusMessage === "Email already subscribed" ? (
        <p className="text-xs text-red-500">{alreadySubscribed}</p>
      ) : statusMessage === "Success" ? (
        <p className="text-xs text-green-500">{success}</p>
      ) : null}
    </div>
  );
};

export default Form;
