import css from './Loader.module.css';

export default function Loader() {
  return (
    <div className={css.wrap} role="status" aria-live="polite">
      <div className={css.card}>
        <span className={css.loader}></span>
        <div className={css.text}>
          <p className={css.title}>Loading tracks...</p>
          <p className={css.caption}>
            Please wait while we fetch the best
            <br />
            travel trucks for you
          </p>
        </div>
      </div>
    </div>
  );
}
