import { WorkWithMeEmail } from './home/WorkWithMeEmail'

/** The last line of a page that doesn’t end in “Work with me”. */
export const Ask = ({ children = 'Hiring, or building something like this?' }: { children?: string }) => (
  <div className="project-end"><p className="project-ask">{children} <WorkWithMeEmail label="Email me" /></p></div>
)
