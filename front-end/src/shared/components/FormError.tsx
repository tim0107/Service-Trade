import styles from "../styles/FormError.module.css";

type Props = {
  message?: string;
};

export default function FormError({ message }: Props) {
  if (!message) return null;
  return <div className={styles.box}>{message}</div>;
}
