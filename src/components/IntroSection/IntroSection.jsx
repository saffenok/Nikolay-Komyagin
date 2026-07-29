import Header from '../Header/Header.jsx'
import Hero from '../Hero/Hero.jsx'
import styles from './IntroSection.module.css'
import kolyaLaugh from '../../assets/images/kolya_laugh_576x.webp'
import kolyaSerious from '../../assets/images/kolya_serious.jpeg'

export default function IntroSection() {
    return (
        <section className={styles.introSection__wrapper}>
            <Header />
            <Hero
                mainImage={kolyaLaugh}
                date='1987 - 2026'
                name='Николай Комягин'
                pretitle='музыкант, актёр, поэт, филолог, искусствовед, педагог'
                descr='основатель и фронтмен группы «Shortparis»'
                secondaryImage={kolyaSerious}
            />
        </section>
    )
}