import styles from "./Hero.module.css";

export default function Hero({ mainImage, date, name, pretitle, descr, secondaryImage }) {
  return (
    <div className={styles.hero}>
      <div className={`${styles.card} ${styles.mainCard}`}>
        <img className={`${styles.banner} ${styles.banner_main}`} src={mainImage} alt={name} />
        <div className={styles.content}>
          <p className={styles.date}>{date}</p>
          <h1 className={`${styles.hero__head} head`}>{name}</h1>
          <p className={styles.pretitle}>{pretitle}</p>
        </div>
      </div>

      
        <div className={`${styles.card} ${styles.textCard}`}>
          <p className={styles.descr}>{descr}</p>
          <a className={`${styles.btnMore} btn`} href="#biography">Узнать больше</a>
        </div>
        <div className={`${styles.card} ${styles.imgCard}`}>
          <img className={`${styles.banner} ${styles.banner_secondary}`} src={secondaryImage} alt="" />
        </div>
     
    </div>
  )
}