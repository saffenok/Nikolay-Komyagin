import Biography from './Biography/Biography.jsx'
import Discography from './Discography/Discography.jsx'
import styles from './SecondSection.module.css'

export default function SecondSection() {

    return (
        <section className={`${styles.secondSection} section`}>
            <div className={`${styles.secondSection__container} container`}>
                <Biography />
                <Discography />
            </div>
        </section>
    );
}