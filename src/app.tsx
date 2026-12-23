import { Header } from './components/Header';
import { Summary } from './components/Summary';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Languages } from './components/Languages';

export function App() {
  return (
    <div className="min-h-screen bg-background px-3 py-8 font-sans text-foreground sm:px-4 print:bg-card print:p-0">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-lg bg-card shadow-lg ring-1 ring-border border-0 print:rounded-none print:ring-0">
          <Header />

          <main className="space-y-10 p-4 sm:p-8">
            <Summary />
            <Experience />
            <Skills />
            <Education />
            <Languages />
          </main>
        </div>
      </div>
    </div>
  );
}
