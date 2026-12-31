import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'

export default function NotFound() {
  return <><PageHeading eyebrow="PAGE NOT FOUND" title="We couldn't find that page." description="The page may have moved or the address may be incorrect."/><div className="page-section"><Link className="primary-button" to="/dashboard">Back to overview</Link></div></>
}
