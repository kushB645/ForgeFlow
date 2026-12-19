import { useRef, useState } from "react";

const labels = { fullName: "Full name", username: "Username", email: "Email", password: "Password" };

export default function useAuthPaper(form, setForm, entries) {
  const formRef = useRef(null);
  const [active, setActive] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const name = entries[active];

  function togglePassword() {
    setShowPassword(previous => !previous);
    formRef.current.elements.namedItem("password").focus({ preventScroll: true });
  }

  function focusEntry() {
    const field = formRef.current.elements.namedItem(entries[active]);
    field.focus({ preventScroll: true });
    return field;
  }

  function insertLetter(letter) {
    const field = focusEntry();
    // Email inputs don't expose a selection range.
    const start = field.selectionStart ?? field.value.length;
    const end = field.selectionEnd ?? start;
    const value = field.value.slice(0, start) + letter + field.value.slice(end);
    field.value = value;
    setForm(previous => ({ ...previous, [field.name]: value }));
    if (field.type !== "email") field.setSelectionRange(start + 1, start + 1);
  }

  function nextEntry(event) {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    const index = entries.indexOf(event.target.name);
    if (index < 0) return;
    event.preventDefault();
    if (event.repeat) return;
    const next = entries[index + 1];
    const formNode = formRef.current;
    (next ? formNode.elements.namedItem(next) : formNode.querySelector("#avatar, button[type=submit]")).focus();
  }

  return {
    showPassword,
    togglePassword,
    entry: {
      label: labels[name],
      togglePassword: name === "password" ? togglePassword : undefined,
      showPassword,
      text: name === "password" && !showPassword ? "•".repeat(form.password.length) : form[name],
      focus: focusEntry,
      insert: insertLetter,
    },
    formProps: {
      ref: formRef,
      onKeyDown: nextEntry,
      onFocus(event) {
        const index = entries.indexOf(event.target.name);
        if (index >= 0) setActive(index);
      },
    },
  };
}
