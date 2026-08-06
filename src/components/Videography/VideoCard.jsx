import styles from './VideoCard.module.css'

export default function VideoCard({ video, onClick }) {
    const { id, title, year, thumbnail, youtubeUrl } = video;

    return (
        <>
            <div className={styles.videocard} onClick={onClick}>
                <img className={styles.videocard__img} src={thumbnail} alt="" />
                <p className={styles.videocard__title}>{title}</p>
                <p className={styles.videocard__year}>{year}</p>
                <p className={`${styles.videocard__link} btn`}>Смотреть</p>
            </div>
        </>
    );
}


