export default function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="heading-row">
      <div>
        <div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div>
        <h1>{title}</h1>
        <p className="subtitle">{description}</p>
      </div>
    </div>
  )
}
