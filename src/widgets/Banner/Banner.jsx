import styles from './Banner.module.scss';
import chair from '../../shared/images/banner-images.png';

function Banner() {
  return (
    <>
      <header className={styles.header}>
        <h2>DudeShape</h2>

        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Contact</a>
        </nav>

        <div className={styles.icons}>
          <span>⌕</span>
          <span>☰</span>
        </div>
      </header>

      <section className={styles.banner}>
        <div className={styles.image}>
          <img src={chair} alt="Кресло" />
        </div>

        <div className={styles.info}>
          <h1>We Help You Make Modern Furniture</h1>
          <p>
            We will help you to make an elegant and luxurious
            interior designed by professional interior designer.
          </p>
          <button>Explore More</button>
        </div>
      </section>

      <div className={styles.trusted}>
        <h3>Trusted by 20,000+ companies</h3>
        <div>
          <span>Mastercard</span>
          <span>Airbnb</span>
          <span>Uber</span>
          <span>PayPal</span>
          <span>Visa</span>
        </div>
      </div>
    </>
  );
}

export default Banner;