import { forwardRef } from "react";
import styles from "../styles/TextInput.module.css";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

const TextInput = forwardRef<HTMLInputElement, Props>(
  ({ label, error, ...rest }, ref) => {
    return (
      <div className={styles.field}>
        <label>{label}</label>
        <input ref={ref} {...rest} />
        {error && <div className={styles.error}>{error}</div>}
      </div>
    );
  },
);

TextInput.displayName = "TextInput";

export default TextInput;
