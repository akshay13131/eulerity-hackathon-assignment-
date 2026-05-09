import { Compass } from 'lucide-react'
import { StatusState } from '../components/StatusState'

export function NotFoundPage() {
  return (
    <StatusState
      title="This page wandered off"
      message="Try heading back to the gallery to keep browsing the pet catalog."
      actionLabel="Return home"
      icon={<Compass size={22} />}
      onAction={() => {
        window.location.assign('/')
      }}
    />
  )
}
