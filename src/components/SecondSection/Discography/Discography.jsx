import { albums } from '../../../data/albums'
import AlbumCard from './AlbumCard'
import styles from './Discography.module.css'

export default function Discography() {
  const epList = albums.filter(item =>
    item.type === 'ep'
  );
  const albumList = albums.filter(item =>
    item.type === 'album'
  );

  return (
    <div className={`${styles.discography} subsection`}>
      <div className={`${styles.head__wrapper_discography} head__wrapper`}>
        <h2 className={`${styles.discography__head} head`}>
          Дискография
        </h2>
        <a className={`${styles.discography__btn} btn`} href="" target="_blank">Слушать все</a>
      </div>

      <div className={styles.albums__wrapper}>
        <div className={`${styles.albums__row} ${styles.ep}`}>
          {epList.map(album =>
            <AlbumCard key={album.id} album={album} />
          )}
        </div>
        <hr className={styles.divider} />
        <div className={`${styles.albums__row} ${styles.album}`}>
          {albumList.map(album =>
            <AlbumCard key={album.id} album={album} />
          )}
        </div>
      </div>
    </div>
  );
}