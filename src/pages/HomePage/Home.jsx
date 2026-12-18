import { Link } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <main className={`${styles.container} home-page-container`}>
      <section className={`${styles.card} home-card`} style={{ "--anim-delay": "0.2s" }}>
        <h1 className={styles.heading} style={{ "--anim-delay": "0.4s" }}>
          Shri Ansuya Mata Mandir Trust Committee
        </h1>
        <h2 className={styles.subheading} style={{ "--anim-delay": "0.6s" }}>
          P.O. Chamoli District, Uttarakhand
        </h2>

        <div className={styles.regInfo} style={{ "--anim-delay": "0.8s" }}>
          <p>Registered under Society Registration Act</p>
          <p>Registration Certificate No: 71/61-62</p>
        </div>
      </section>

      <div className={`${styles.buttonGroup} home-language-buttons`} style={{ "--anim-delay": "1.0s" }}>
        <Link className={styles.langBtn} to="/IntroductionPageEnglish">
          English <span aria-hidden="true">&#8594;</span>
        </Link>
        <Link className={styles.langBtn} to="/IntroductionPageHindi">
          हिन्दी <span aria-hidden="true">&#8594;</span>
        </Link>
      </div>
    </main>
  );
}
