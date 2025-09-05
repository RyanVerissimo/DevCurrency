import { Link } from "react-router-dom";
import styles from "./notfound.module.css";

export default function Notfound() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Página 404, esta página não existe!</h1>
      <span className={styles.span}>
        Clique <Link to="/">aqui</Link> para voltar
      </span>
    </div>
  );
}
