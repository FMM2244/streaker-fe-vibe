import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import PageHeading from '../components/PageHeading'
import UnavailablePanel from '../components/UnavailablePanel'

export default function Dashboard() {
  return (
    <>
      <PageHeading eyebrow="YOUR DAILY DASHBOARD" title="Make today count" description="A little progress each day adds up to something big."/>
      <div className="date-line"><Icon name="calendar" size={16}/><span>TODAY</span><span className="date-separator"/><span>ONE DAY AT A TIME</span></div>
      <div className="dashboard-grid">
        <div>
          <div className="section-heading"><div><div className="section-kicker">THE EVERYDAY</div><h2>Today's habits</h2><p>Your routines, all in one place.</p></div><Link to="/habits" className="text-link">My habits <Icon name="arrow" size={15}/></Link></div>
          <UnavailablePanel icon="check" title="Habits are unavailable" description="Your habits will appear here when the habit service is connected."/>
        </div>
        <div>
          <div className="section-heading"><div><div className="section-kicker">MAKE SPACE FOR WHAT MATTERS</div><h2>Today's plan</h2><p>A little structure goes a long way.</p></div><Link to="/planner" className="text-link">Planner <Icon name="arrow" size={15}/></Link></div>
          <UnavailablePanel icon="calendar" title="Your plan is unavailable" description="Your scheduled tasks will appear here when a planning service is connected."/>
        </div>
      </div>
    </>
  )
}
