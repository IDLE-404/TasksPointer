import styles from "./style/Styles.module.css";
import { FiCheckCircle } from "react-icons/fi";

const History = () => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>Points History</div>
      <div className={styles.historyItem}>
        <div className={styles.itemLeft}>
          <FiCheckCircle className={styles.icon} />
          <div className={styles.itemText}>
            <span>213</span>
            <p>Task completed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;