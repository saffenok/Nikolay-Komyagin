import styles from './VideoCard.module.css'

export default function VideoCard({ video, onClick }) {
    const { id, title, year, thumbnail, youtubeUrl } = video;

    return (
        <>
            <div className={styles.videocard} onClick={onClick}>
                <div className={styles.video__wrapper}>
                    <img className={styles.videocard__img} src={thumbnail} alt="" />
                    <svg className={styles.videocard__playIcon} xmlns="http://w3.org" viewBox="0 0 512 361" width="50" height="50">
                        <path fill="#A61C2E" d="M500.3 56.4c-5.9-22.1-23.3-39.5-45.4-45.4C415.2 0 256 0 256 0S96.8 0 57.1 11c-22.1 5.9-39.5 23.3-45.4 45.4C0 96.1 0 180.5 0 180.5s0 84.4 11.7 124.1c5.9 22.1 23.3 39.5 45.4 45.4 39.7 11 198.9 11 198.9 11s159.2 0 198.9-11c22.1-5.9 39.5-23.3 45.4-45.4 11.7-39.7 11.7-124.1 11.7-124.1s0-84.4-11.7-124.1z" />
                        <path fill="#FFFFFF" d="M202.6 256.5v-152l134.4 76-134.4 76z" />
                    </svg>
                </div>
                <p className={styles.videocard__title}>{title}</p>
                <p className={styles.videocard__year}>{year}</p>
            </div>
        </>
    );
}


