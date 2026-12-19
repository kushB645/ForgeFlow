import useAuthPaper from "./useAuthPaper";
import AuthLayout from "./AuthLayout";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/auth.service";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff } from "react-icons/fi";

const entries = ["fullName", "username", "email", "password"];

const Register = () => {
  const navigate = useNavigate();

  const [avatar, setAvatar] = useState(null);


  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
  });

  const { entry, formProps, showPassword, togglePassword } = useAuthPaper(form, setForm, entries);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("fullName", form.fullName);
    formData.append("username", form.username);
    formData.append("email", form.email);
    formData.append("password", form.password);

    if (avatar) {
      formData.append("avatar", avatar);
    }

    try {
      setLoading(true);

      await registerUser(formData);

      toast.success("Registration successful");

      navigate("/login");
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout register entry={entry}>
      <form {...formProps} onSubmit={handleSubmit}>
        <div className="grid gap-x-3 lg:grid-cols-2">
        <div className="mb-4">
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm font-medium text-[var(--ff-fg-muted)]"
          >
            Full Name
          </label>

          <input
            id="fullName"
            name="fullName"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-sm text-[var(--ff-fg)] outline-none transition placeholder:text-[var(--ff-fg-muted)] focus:border-[#e34a4f] focus:ring-2 focus:ring-[#e34a4f]/10 sm:text-base"
          />
        </div>

        {/* Username */}
        <div className="mb-4">
          <label
            htmlFor="username"
            className="mb-2 block text-sm font-medium text-[var(--ff-fg-muted)]"
          >
            Username
          </label>

          <input
            id="username"
            name="username"
            placeholder="Choose a username"
            value={form.username}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-sm text-[var(--ff-fg)] outline-none transition placeholder:text-[var(--ff-fg-muted)] focus:border-[#e34a4f] focus:ring-2 focus:ring-[#e34a4f]/10 sm:text-base"
          />
        </div>

        </div>
        <div className="mb-4">
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-[var(--ff-fg-muted)]"
          >
            Email
          </label>

          <input
            id="email" autoComplete="email"
          type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-sm text-[var(--ff-fg)] outline-none transition placeholder:text-[var(--ff-fg-muted)] focus:border-[#e34a4f] focus:ring-2 focus:ring-[#e34a4f]/10 sm:text-base"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-[var(--ff-fg-muted)]"
          >
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              autoComplete="new-password"
            type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 pr-12 text-sm text-[var(--ff-fg)] outline-none transition placeholder:text-[var(--ff-fg-muted)] focus:border-[#e34a4f] focus:ring-2 focus:ring-[#e34a4f]/10 sm:text-base"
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
        </div>

        {/* Avatar */}
        <div className="mb-6">
          <label
            htmlFor="avatar"
            className="mb-2 block text-sm font-medium text-[var(--ff-fg-muted)]"
          >
            Profile Picture
            <span className="ml-1 text-[var(--ff-fg-muted)]">(optional)</span>
          </label>

          <div className="rounded-xl border border-dashed border-[var(--ff-border-color)] bg-[var(--ff-bg)] p-3">
            <input
              id="avatar"
              type="file"
              accept="image/*"
              onChange={(e) => setAvatar(e.target.files?.[0] || null)}
              className="w-full text-xs text-[var(--ff-fg-muted)] file:mr-3 file:rounded-lg file:border-0 file:bg-[#e34a4f]/10 file:px-3 file:py-2 file:text-xs file:font-medium file:text-[var(--ff-accent-text)] hover:file:bg-[#e34a4f]/20 sm:text-sm"
            />
          </div>

          {avatar && (
            <p className="mt-2 truncate text-xs text-[var(--ff-fg-muted)]">
              Selected: {avatar.name}
            </p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#ed5056] py-3 font-bold text-[#191b1e] transition hover:bg-[#fb7176] disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        {/* Login */}
        <p className="mt-6 text-center text-sm text-[var(--ff-fg-muted)] sm:text-base">
          Already have an account?{" "}
          <Link
            className="font-medium text-[var(--ff-accent-text)] transition hover:underline"
            to="/login"
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
