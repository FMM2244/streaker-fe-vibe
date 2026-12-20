import PageHeading from '../components/PageHeading'
import UnavailablePanel from '../components/UnavailablePanel'

export default function Settings() {
  return <><PageHeading eyebrow="YOUR WORKSPACE" title="Settings" description="Manage your workspace preferences."/><div className="page-section"><UnavailablePanel icon="settings" title="Settings are unavailable" description="Account settings will be available when the account service is connected."/></div></>
}
