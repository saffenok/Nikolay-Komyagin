import styles from "./Header.module.css"
import appleIcon from '../../assets/icons/apple.png';

export default function Header() {
  return (
    <header className={styles.header}>
      <img className={styles.icon} src={appleIcon} alt="apple" width={40} />
      <nav className={styles.nav}>
        <ul className={styles.list}>
          <li className={styles.item}>Главная</li>
          <li className={styles.item}>Биография</li>
          <li className={styles.item}>Музыка</li>
          <li className={styles.item}>Фильмы</li>
          <li className={styles.item}>Галерея</li>
          <li className={styles.item}>Стена памяти</li>
        </ul>
      </nav>
    </header>
  )
}