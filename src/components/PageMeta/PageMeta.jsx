import { Helmet } from 'react-helmet-async';

const APP_TITLE = 'TravelTrucks';

function formatTitle(title) {
  return title ? `${title} | ${APP_TITLE}` : APP_TITLE;
}

export default function PageMeta({ title }) {
  return (
    <Helmet>
      <title>{formatTitle(title)}</title>
    </Helmet>
  );
}
