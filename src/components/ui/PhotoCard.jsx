export default function PhotoCard({ photo, title, children }) {
  return <article className="photo-card" data-enter>
    <img src={photo} alt="" loading="lazy" />
    <h3>{title}</h3><p>{children}</p>
  </article>;
}
