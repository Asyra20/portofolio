import Experience from '@/components/experience/experience';
import Narrative from '@/components/experience/narrative';

export default function Page() {
  return (
    <main>
      <a className="skip-link" href="/story#narrative">Read the narrative</a>
      <div className="scroll-space" aria-hidden="true" />
      <Experience />
      <noscript><Narrative /></noscript>
    </main>
  );
}
