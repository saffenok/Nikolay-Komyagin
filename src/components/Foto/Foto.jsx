import styles from './Foto.module.css'

export default function Foto({ section, src }) {
  let className = styles[`in_${section}`];

  return (
    <>
      <div className={`${styles.foto} ${className}`}>
        <img src={src} alt="" />
      </div>
    </>
  );
}