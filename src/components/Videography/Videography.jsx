import { videos } from '../../data/videos'
import VideoCard from './VideoCard'
import VideoModal from './VideoModal'
import styles from './Videography.module.css'
import { useState } from 'react'

export default function Videography() {
    const [selectedVideo, setSelectedVideo] = useState(null);

    return (
        <section className={`${styles.videography} section`}>
            <div className={`${styles.head__wrapper_videography} head__wrapper`}>
                <h2 className={`${styles.videography__head} head`}>Клипы</h2>
                <a className={`${styles.videography__btn} btn`} href="https://youtube.com/@shortparis?si=vDKN83ewu0OtqQsk" target="_blank">Смотреть все</a>
            </div>

            <div className={styles.videos__wrapper}>
                {videos.map(video =>
                    <VideoCard key={video.id} video={video} onClick={() => setSelectedVideo(video)} />
                )}
            </div>

            {selectedVideo &&
                (<VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />)}
        </section>
    );
}