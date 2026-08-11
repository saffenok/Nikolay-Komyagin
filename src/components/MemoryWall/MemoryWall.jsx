import styles from './MemoryWall.module.css'

export default function MemoryWall() {
  return (
    <section className={`${styles.memorywall} section`}>
      <div className={`${styles.memorywall__container} container`}>
        <h1>MemoryWall</h1>
        <p>Раздел в разработке</p>
      </div>
    </section>
  )
}