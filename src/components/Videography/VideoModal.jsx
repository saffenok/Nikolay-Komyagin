import styles from './VideoModal.module.css'

export default function VideoModal({ video, onClose }) {

    return (
        <div className={styles.overlay}>
            <div className={styles.videomodal}>
                <div className={`${styles.videomodal__head} head__wrapper`}>
                    <p className={styles.videomodal__title}>Shortparis - {video.title}</p>
                    <button className={`${styles.videomodal__btn} btn`} onClick={onClose}>Закрыть</button>
                </div>

                <iframe className={styles.videomodal__video} width="560" height="315" src={video.youtubeUrl} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </div>
    );
}