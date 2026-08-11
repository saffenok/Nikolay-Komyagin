import Header from './Header/Header.jsx'
import Hero from './Hero/Hero.jsx'
import styles from './IntroSection.module.css'

import mainImg from '../../assets/images/kolya_laugh_576x.webp'
import secondaryImg from '../../assets/images/kolya-na-scene_1075.jpg'

export default function IntroSection() {
    return (
        <section className={styles.introSection}>
            <div className={`${styles.introSection__container} container`}>
                <Header />
                <Hero
                    mainImage={mainImg}
                    date='1987 - 2026'
                    name='Николай Комягин'
                    pretitle='музыкант, актёр, поэт, филолог, искусствовед, педагог'
                    descr='основатель и фронтмен группы «Shortparis»'
                    secondaryImage={secondaryImg}
                />
            </div>
        </section>
    )
}