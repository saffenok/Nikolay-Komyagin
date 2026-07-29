import styles from "./Hero.module.css";

export default function Hero({ mainImage, date, name, pretitle, descr, secondaryImage }) {
  return (
    <section className={styles.hero}>
      <div className={`${styles.card} ${styles.mainCard}`}>
        <img className={styles.banner} src={mainImage} alt={name} />
        <div className={styles.content}>
          <p className={styles.date}>{date}</p>
          <h1 className={`${styles.hero__head} head`}>{name}</h1>
          <p className={styles.pretitle}>{pretitle}</p>
        </div>
      </div>

      <div className={styles.cardsWrapper}>
        <div className={`${styles.card} ${styles.textCard}`}>
          <p className={styles.descr}>{descr}</p>
          <a className={`${styles.btnMore} btn`} href="#biography">УЗНАТЬ БОЛЬШЕ</a>
        </div>
        <div className={`${styles.card} ${styles.imgCard}`}>
          <img className={styles.banner} src={secondaryImage} alt="" />
        </div>
      </div>
    </section>
  )
}