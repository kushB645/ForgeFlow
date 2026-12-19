import useAuthPaper from "./useAuthPaper";
import AuthLayout from "./AuthLayout";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, getCurrentUser } from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff, FiMail, FiLock, FiArrowUpRight } from "react-icons/fi";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const { entry, formProps, showPassword, togglePassword } = useAuthPaper(form, setForm, ["email", "password"]);
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Login and set authentication cookies
      const loginResponse = await loginUser(form);
      console.log("LOGIN RESPONSE:", loginResponse);

      // Immediately get the logged-in user
      const currentUser = await getCurrentUser();

      // Update AuthContext
      setUser(currentUser);

      toast.success("Login successful");

      navigate("/workspace");
    } catch (error) {
      console.error("Login error:", error);

      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout entry={entry}>
      <form {...formProps} onSubmit={handleSubmit}>
        <label htmlFor="email" className="mb-2 block text-sm">Email</label>
        <div className="relative mb-5">
          <FiMail aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--ff-fg-muted)]" />
        <input
          id="email" autoComplete="email"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-lg border border-[var(--ff-border-color)] bg-[var(--ff-bg)] p-3 pl-11 text-[var(--ff-fg)] outline-none focus:border-[#e34a4f] focus:ring-2 focus:ring-[#e34a4f]/15"
        />

        </div>
        <label htmlFor="password" className="mb-2 block text-sm">Password</label>
        <div className="relative mb-7">
          <FiLock aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--ff-fg-muted)]" />

          <input
            id="password" autoComplete="current-password"
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            className="w-full rounded-lg border border-[var(--ff-border-color)] bg-[var(--ff-bg)] p-3 pl-11 pr-11 text-[var(--ff-fg)] outline-none focus:border-[#e34a4f] focus:ring-2 focus:ring-[#e34a4f]/15"
          />

          <button
            type="button"
            onClick={togglePassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ff-fg-muted)] transition hover:text-[var(--ff-accent-text)]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <FiEyeOff size={19} /> : <FiEye size={19} />}
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-3 w-full rounded-lg bg-[#ed5056] py-3 font-bold text-[#191b1e] transition hover:bg-[#fb7176] disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Sign in"} <FiArrowUpRight aria-hidden />
        </button>

        <p className="mt-6 border-t border-[var(--ff-border-color)] pt-5 text-center text-sm text-[var(--ff-fg-muted)]">
          New to ForgeFlow?{" "}
          <Link
            className="text-[var(--ff-accent-text)] hover:underline"
            to="/register"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
