import { InputHTMLAttributes } from "react";
import styles from "./InputField.module.css";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const InputField = ({ label, error, ...props }: InputFieldProps) => {
  return (
    <div className={styles.inputGroup}>
      <label htmlFor={props.name}>{label}</label>
      <input {...props} />
      {error && <div className={styles.error}>⚠ {error}</div>}
    </div>
  );
};

export default InputField;
