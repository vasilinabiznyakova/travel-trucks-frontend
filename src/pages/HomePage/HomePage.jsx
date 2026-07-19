import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button.jsx';
import PageMeta from '../../components/PageMeta/PageMeta.jsx';
import css from './HomePage.module.css';

export default function HomePage() {
  return (
    <>
      <PageMeta />
      <section className={css.hero}>
        <div className="container">
          <div className={css.content}>
            <h1>Campers of your dreams</h1>
            <p>You can find everything you want in our catalog</p>
            <Button as={Link} to="/catalog" className={css.cta}>
              View Now
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
