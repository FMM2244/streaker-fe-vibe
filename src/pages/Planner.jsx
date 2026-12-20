import PageHeading from '../components/PageHeading'
import UnavailablePanel from '../components/UnavailablePanel'

export default function Planner() {
  return <><PageHeading eyebrow="MAKE SPACE FOR WHAT MATTERS" title="My planner" description="A little structure goes a long way."/><div className="page-section"><UnavailablePanel icon="calendar" title="Your plan is unavailable" description="Your tasks will appear here when a planning service is connected."/></div></>
}
