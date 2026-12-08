import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AboutLeadership} from './components/AboutLeadership';
import {ConsultationModal} from './components/ConsultationModal';
import {ContactSection} from './components/ContactSection';
import {CoreServices} from './components/CoreServices';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ProcessSection} from './components/ProcessSection';
import {ReviewsSection} from './components/ReviewsSection';
import {ServiceDetailModal} from './components/ServiceDetailModal';
import {DiscoveryTopic, MainServicePillar} from './data/paknetfix';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeServiceDetail, setActiveServiceDetail] =
    useState<MainServicePillar | null>(null);
  const [selectedTopic, setSelectedTopic] =
    useState<DiscoveryTopic>('Web Development');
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
      <div className="min-h-screen bg-[#F8F7F4] text-[#0A0A0A]">
        <Navbar onOpenModal={() => setModalOpen(true)} />

        <main>
          <Hero
            onStartProblem={() => scrollToContact()}
            onInspectService={(svc) => setActiveServiceDetail(svc)}
          />

          <CoreServices
            onSelectService={(svc) => setActiveServiceDetail(svc)}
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

        <ServiceDetailModal
          service={activeServiceDetail}
          onClose={() => setActiveServiceDetail(null)}
          onScopeService={(topic, note) => scrollToContact(topic, note)}
        />

        <ConsultationModal
          isOpen={modalOpen}
          initialTopic={selectedTopic}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
