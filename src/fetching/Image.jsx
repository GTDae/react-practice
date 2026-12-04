import { useFetch } from "./useFetch.js";
// The import is an object: styles.frame holds the generated class name.
import styles from "./Image.module.css";

const PICSUM = "https://picsum.photos/v2/list";

// The lesson's Image component, on top of the hook.
export function Image() {
  const { data, error, loading } = useFetch(PICSUM);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className={styles.error}>A network error was encountered</p>;

  return (
    <figure className={styles.frame}>
      <img src={data[0].download_url} alt={`A photo by ${data[0].author}`} width="300" />
      <figcaption className={styles.caption}>Photo by {data[0].author}</figcaption>
    </figure>
  );
}

// Lifting a request up. If Bio fetched its own text it would only start
// once Profile had finished loading and drawn it: one request waiting on
// another, a waterfall. Here Profile starts both at once and passes the
// answer down as a prop.
export function Profile() {
  const image = useFetch(PICSUM);
  const bio = useFetch("https://example.com/bio.json");

  if (image.loading) return <p>Loading...</p>;
  if (image.error) return <p className={styles.error}>A network error was encountered</p>;

  return (
    <div>
      <img src={image.data[0].download_url} alt="" width="300" />
      <Bio bio={bio} />
    </div>
  );
}

function Bio({ bio }) {
  if (bio.loading) return <p>Loading the bio...</p>;
  if (bio.error) return <p className={styles.error}>The bio could not be loaded</p>;
  return <p>{bio.data.text}</p>;
}
