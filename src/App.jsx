import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./utils/form-schema";
function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });
  return (
    <form onSubmit={handleSubmit((data) => console.log(data))}>
      <div>
        <input type="email" {...register("email")} />
        <span>{errors.email?.message}</span>
      </div>
      <div>
        <input type="password" {...register("password")} />
        <span>{errors.password?.message}</span>
      </div>
      <button type="Submit"> Login</button>
    </form>
  );
}

export default App;
