import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SubdomainInput from "./subdomain-input";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAxiosPost } from "@/hooks/useAxiosPost";
import { useAuth } from "@/context/auth-context";
import { useNavigate } from "@tanstack/react-router";
import { RoutesPath } from "@/routes/routes";

interface SigninCredentialPayload {
  Identification_document: string;
  password: string;
  // subdomain: string;
}

interface SignInCredentialResponse {
  access_token: string;
  message: string;
  refresh_token: string;
}

const SigninSchema = Yup.object().shape({
  Identification_document: Yup.string()
    .min(9, "¡Oops! Tu documento parece muy corto")
    .max(50, "¡Vaya! Tu documento es demasiado largo")
    .required("No olvides ingresar tu documento"),

  password: Yup.string()
    .min(6, "Tu contraseña debe tener al menos 6 caracteres")
    .max(50, "¡Demasiado larga! Ingresa una contraseña más corta")
    .required("Necesitamos tu contraseña para entrar"),

  // subdomain: Yup.string().required("¿Cuál es tu subdominio? No lo olvides 😉"),
});

export function LoginForm({ className, ...props }: React.ComponentProps<"form">) {
  const [success, setSuccess] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [errorAuth, seterrorAuth] = useState("");
  const { post, loading, error } = useAxiosPost<SigninCredentialPayload, SignInCredentialResponse>();

  const handleLogin = async (values: SigninCredentialPayload) => {
    try {
      const response = await post(
        "/auth/sign-in-credential",
        {
          Identification_document: values.Identification_document,
          password: values.password,
          // subdomain: values.subdomain,
        },
        // { headers: { "X-TENANT-DOMAIN": values.subdomain } }
      );

      login(response.access_token);
      setSuccess(response.message || "Login exitoso!");
      // localStorage.setItem("tenant", values.subdomain);
      navigate({ to: RoutesPath.DASHBOARD });

      console.log("Respuesta API:", response);
    } catch (err) {
      console.error("Error during login:", err);
      seterrorAuth("Error de autenticación. Por favor, verifica tus credenciales.");
    }
  };

  return (
    <Formik
      initialValues={{ Identification_document: "", password: "", subdomain: "" }}
      validationSchema={SigninSchema}
      onSubmit={handleLogin}
    >
      {() => (
        <Form className={cn("flex flex-col gap-6", className)} {...props}>
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-2xl font-bold">Accede a tu cuenta</h1>
            <p className="text-muted-foreground text-sm">
              Ingresa tu número de cédula o documento para iniciar sesión
            </p>
          </div>

          <div className="grid gap-6">
            {/* Subdominio */}
            {/* <SubdomainInput name="subdomain" /> */}

            {/* Documento de identidad */}
            <div className="grid gap-3">
              <Label htmlFor="Identification_document">Documento de identidad</Label>
              <Field
                as={Input}
                id="Identification_document"
                name="Identification_document"
                type="text"
                placeholder="222222222"
              />
              <ErrorMessage name="Identification_document" component="div" className="text-red-600 text-sm" />
            </div>

            <div className="grid gap-3">
              <div className="flex items-center">
                <Label htmlFor="password">Contraseña</Label>
                <a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
              <Field as={Input} id="password" name="password" type="password" placeholder="********" />
              <ErrorMessage name="password" component="div" className="text-red-600 text-sm" />
            </div>

            <Button type="submit" className="w-full bg-primary hover:opacity-90 cursor-pointer" disabled={loading}>
              {loading ? "Cargando..." : "Login"}
            </Button>

            {success && <div className="text-green-600 text-center">{success}</div>}
            {error && <div className="text-red-600 text-center">{errorAuth}</div>}
          </div>
        </Form>
      )}
    </Formik>
  );
}
