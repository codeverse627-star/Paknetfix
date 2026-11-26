import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AboutLeadership} from './components/AboutLeadership';
import {ConsultationModal} from './components/ConsultationModal';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ProcessSection} from './components/ProcessSection';
import {ReviewsSection} from './components/ReviewsSection';
import {ServicesExplorer} from './components/ServicesExplorer';
import {SolutionsBento} from './components/SolutionsBento';
import {DiscoveryTopic} from './data/paknetfix';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<DiscoveryTopic>(
    'Website & Digital Solutions'
  );
  const [preselectedServiceNote, setPreselectedServiceNote] = useState<
    string | undefined
  >(undefined);

  const scrollToContact = (topic?: DiscoveryTopic, serviceNote?: string) => {
    if (topic) {
      setSelectedTopic(topic);
    }
    if (serviceNote) {
      setPreselectedServiceNote(serviceNote);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F4] text-[#111111]">
        <Navbar onOpenModal={() => setModalOpen(true)} />

        <main>
          <Hero onStartProblem={() => scrollToContact()} />

          <SolutionsBento
            onSelectTopic={(topic) => scrollToContact(topic)}
          />

          <ServicesExplorer
            onSelectService={(topic, serviceTitle) =>
              scrollToContact(topic, serviceTitle)
            }
          />

          <ProcessSection />

          <AboutLeadership />

          <ReviewsSection />

          <ContactSection
            selectedTopic={selectedTopic}
            preselectedServiceNote={preselectedServiceNote}
            onTopicChange={setSelectedTopic}
          />
        </main>

        <Footer />

        <ConsultationModal
          isOpen={modalOpen}
          initialTopic={selectedTopic}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
