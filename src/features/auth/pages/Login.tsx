import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../queries";
import { TextBox } from "../../../shared/components/forms";

interface LoginFormValues {
  userId: string;
  password: string;
}

export default function Login() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useLoginMutation();

  const form = useForm<LoginFormValues>({
    defaultValues: {
      userId: "",
      password: "",
    },
  });

  async function handleLogin(values: LoginFormValues) {
    const response = await mutateAsync(values);

    localStorage.setItem("user", JSON.stringify(response));
    navigate("/home");
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1 className="text-4xl mb-4">Login</h1>

      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={form.handleSubmit(handleLogin)}
      >
        <TextBox
          label="User ID"
          name="userId"
          control={form.control}
          placeholder="Enter user ID"
        />

        <TextBox
          label="Password"
          name="password"
          control={form.control}
          placeholder="Enter password"
        />

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-black text-white py-2 rounded"
        >
          {isPending ? "Please wait..." : "Login"}
        </button>

        <p className="text-sm mt-4 text-center">
          Don&apos;t have an account?{" "}
          <Link
            to="/auth/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}
