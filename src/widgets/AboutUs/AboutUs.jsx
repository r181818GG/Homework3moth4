import styles from './AboutUs.module.scss';
import sofa from '../../shared/images/about.png';

function AboutUs() {
  return (
    <section className={styles.about}>
      <div className={styles.image}>
        <img src={sofa} alt="Диван" />
      </div>

      <div className={styles.info}>
        <h2>About Us</h2>
        <p>
          We are a team of professional designers who create
          beautiful and comfortable furniture for your home.
        </p>

        <div className={styles.item}>
          <h3>Best Quality</h3>
          <p>We provide the best quality furniture.</p>
        </div>

        <div className={styles.item}>
          <h3>100% Secure</h3>
          <p>Your comfort and safety are important to us.</p>
        </div>

        <div className={styles.item}>
          <h3>Free Shipping</h3>
          <p>We deliver furniture to your home for free.</p>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;