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
    <div>
      <Header />
      <main>
        <PersonalInfo />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Languages />
        <Hobbies />
      </main>
      <Footer />
    </div>
  );
}

export default App;