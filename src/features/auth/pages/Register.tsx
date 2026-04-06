import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useRegisterMutation } from "../queries";
import { TextBox } from "../../../shared/components/forms";

interface RegisterFormValues {
  name: string;
  userId: string;
  password: string;
}

export default function Register() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useRegisterMutation();

  const form = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      userId: "",
      password: "",
    },
  });

  async function handleRegister(values: RegisterFormValues) {
    await mutateAsync(values);
    navigate("/login");
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <h1 className="text-4xl mb-4">Register</h1>

      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={form.handleSubmit(handleRegister)}
      >
        <TextBox
          label="Name"
          name="name"
          control={form.control}
          placeholder="Enter name"
        />

        <TextBox
          label="User ID"
          name="userId"
          control={form.control}
          placeholder="Enter user id"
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
          {isPending ? "Please wait..." : "Register"}
        </button>
      </form>
    </div>
  );
}
