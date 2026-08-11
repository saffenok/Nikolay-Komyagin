import styles from './AlbumCard.module.css'

export default function AlbumCard({ album }) {
    const { id, name, year, cover, type, link } = album;
    let cardSize;
    if (type === 'album') {
        cardSize = 'large';
    } else {
        cardSize = 'small';
    }

    return (
        <a className={styles.albumCard__link} href={link} target='_blank'>
            <div className={`${styles.albumCard} ${styles[`albumCard_${cardSize}`]}`}>
                <img src={cover} alt={name} className={`cover_${cardSize}`} />
                <p className={styles.name}>{name}</p>
                <p className={styles.year}>{year}</p>
            </div>
        </a>
    );
}