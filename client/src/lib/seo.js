import { Helmet } from 'react-helmet';

export const setSEO = ({
  title = 'AfroVistaUK - Premier African Event Ticketing',
  description = 'Experience the vibrant culture of AfroVistaUK. Book premium event tickets, early bird access, and VIP packages.',
  image = 'https://afrovista.uk/og-image.png',
  url = 'https://afrovista.uk',
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <link rel="canonical" href={url} />
    </Helmet>
  );
};
