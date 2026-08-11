import Videography from './Videography/Videography.jsx'
import Foto from '../Foto/Foto.jsx'
import styles from './ThirdSection.module.css'

import vLondone from '../../assets/images/shortparis-v-londone.jpg'

export default function ThirdSection() {

    return (
        <section className={`${styles.thirdSection} section`}>
            <div className={`${styles.thirdSection__container} container`}>
                <Videography />
                <Foto section='third' src={vLondone}/>
            </div>
        </section>
    );
}