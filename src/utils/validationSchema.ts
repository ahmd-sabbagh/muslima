import { useTranslations } from "next-intl";
import z from "zod";
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;

export const loginSchema = () => {
  const t = useTranslations();
  return z.object({
    email: z
      .string()
      .toLowerCase()
      .trim()
      .email({ message: t("The email is invalid") }),
    password: z
      .string()
      .min(6, t("The password must be at least characters long")),
  });
};
