import Header from './components/Header';
import PersonalInfo from './components/PersonalInfo';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Languages from './components/Languages';
import Hobbies from './components/Hobbies';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />
      <main className="mx-auto grid max-w-5xl gap-6 px-6 py-10 md:grid-cols-2">
        <PersonalInfo />
        <Languages />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Hobbies />
      </main>
      <Footer />
    </div>
  );
}

export default App;