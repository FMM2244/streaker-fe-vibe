import PageHeading from '../components/PageHeading'
import UnavailablePanel from '../components/UnavailablePanel'

export default function Habits() {
  return <><PageHeading eyebrow="THE EVERYDAY" title="My habits" description="Your routines, all in one place."/><div className="page-section"><UnavailablePanel icon="check" title="Habits are unavailable" description="Habit management will be available when the habit service is connected."/></div></>
}
