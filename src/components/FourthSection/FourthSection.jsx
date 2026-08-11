import Gallery from './Gallery/Gallery.jsx'
import Filmography from './Filmography/Filmography.jsx'
import Foto from '../Foto/Foto.jsx'
import styles from './FourthSection.module.css'

export default function FourthSection() {

    return (
        <section className={`${styles.fourthSection} section`}>
            <div className={`${styles.fourthSection__container} container`}>
                <Gallery />
                <Filmography />
                <Foto section='fourth' src=''/>
            </div>
        </section>
    );
}