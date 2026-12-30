import styles from "../styles/Button.module.css";

type Props = {
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  loading?: boolean;
};

export default function Button({
  children,
  type = "button",
  onClick,
  loading = false,
}: Props) {
  return (
    <button
      className={styles.btn}
      type={type}
      onClick={onClick}
      disabled={loading}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
