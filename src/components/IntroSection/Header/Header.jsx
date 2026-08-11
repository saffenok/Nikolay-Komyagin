import styles from "./Header.module.css"
import { useState } from 'react'

import appleIcon from '../../../assets/icons/apple.png'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header}>
      <a className={styles.icon__link} href="#">
        <img className={styles.icon} src={appleIcon} alt="apple" width={40} />
      </a>
      <button className={`${styles.link__nav} btn`} onClick={toggleMenu}>Навигация</button>
      <nav className={`${styles.nav} ${isMenuOpen ? styles.nav_open : ''}`}>
        <ul className={styles.list}>
          <li className={styles.item}>Главная</li>
          <li className={styles.item}>Биография</li>
          <li className={styles.item}>Музыка</li>
          <li className={styles.item}>Клипы</li>
          <li className={styles.item}>Фильмы</li>
          <li className={styles.item}>Галерея</li>
          <li className={styles.item}>Стена памяти</li>
        </ul>
      </nav>
    </header>
  )
}