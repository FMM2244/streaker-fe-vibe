import Icon from './Icon'

export default function UnavailablePanel({ icon, title, description }) {
  return (
    <section className="panel unavailable-panel">
      <div className="empty-icon"><Icon name={icon} size={22}/></div>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  )
}
