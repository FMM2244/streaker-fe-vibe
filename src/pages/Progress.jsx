import PageHeading from '../components/PageHeading'
import UnavailablePanel from '../components/UnavailablePanel'

export default function Progress() {
  return <><PageHeading eyebrow="KEEP IT UP" title="Your progress" description="Every check-in is a step in the right direction."/><div className="page-section"><UnavailablePanel icon="chart" title="Progress is unavailable" description="Your streaks and history will appear here when the habit service is connected."/></div></>
}
