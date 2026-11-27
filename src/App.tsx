import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CustomCursor } from './components/CustomCursor';
import { FavouriteThings } from './components/FavouriteThings';
import { FinalPromise } from './components/FinalPromise';
import { FriendshipQuiz } from './components/FriendshipQuiz';
import { FriendshipTimeline } from './components/FriendshipTimeline';
import { InsideJokes } from './components/InsideJokes';
import { KonajeKalluSection } from './components/KonajeKalluSection';
import { KoragajjaSection } from './components/KoragajjaSection';
import { MemoryGallery } from './components/MemoryGallery';
import { MusicController } from './components/MusicController';
import { NavigationControls } from './components/NavigationControls';
import { OpeningScreen } from './components/OpeningScreen';
import { PageShell } from './components/PageShell';
import { PersonalLetter } from './components/PersonalLetter';
import { SurpriseGift } from './components/SurpriseGift';
import { VideoGallery } from './components/VideoGallery';
import { WelcomeSection } from './components/WelcomeSection';
import { type PageId } from './data/storyData';

export function App() {
  const [activePage, setActivePage] = useState<PageId>('opening');
  const [hasInteracted, setHasInteracted] = useState(false);

  const navigateTo = (pageId: PageId) => {
    setHasInteracted(true);
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReplayOpening = () => {
    setActivePage('opening');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const renderStoryPage = () => {
    switch (activePage) {
      case 'welcome':
        return <WelcomeSection />;
      case 'story':
        return <FriendshipTimeline />;
      case 'memories':
        return <MemoryGallery />;
      case 'konaje':
        return <KonajeKalluSection />;
      case 'koragajja':
        return <KoragajjaSection />;
      case 'videos':
        return <VideoGallery />;
      case 'favourites':
        return <FavouriteThings />;
      case 'jokes':
        return <InsideJokes />;
      case 'surprise':
        return <SurpriseGift />;
      case 'letter':
        return <PersonalLetter />;
      case 'promise':
        return <FinalPromise onReplayOpening={handleReplayOpening} />;
      default:
        return <WelcomeSection />;
    }
  };

  const isGateScreen = activePage === 'opening' || activePage === 'quiz';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip text-slate-100">
        <AmbientBackdrop
          petalCount={activePage === 'opening' ? 12 : 9}
          particleCount={20}
          intensity={activePage === 'opening' ? 'luminous' : 'calm'}
        />
        <CustomCursor />

        {!isGateScreen && (
          <NavigationControls
            activePage={activePage}
            onNavigate={navigateTo}
            onReplayOpening={handleReplayOpening}
          />
        )}

        <main className={!isGateScreen ? 'relative z-10 pt-4 md:pt-16' : 'relative z-10'}>
          <AnimatePresence mode="wait">
            {activePage === 'opening' && (
              <OpeningScreen
                key="page-opening"
                onEnter={() => navigateTo('quiz')}
                onJumpToSection={(id) => navigateTo(id as PageId)}
              />
            )}

            {activePage === 'quiz' && (
              <FriendshipQuiz
                key="page-quiz"
                onContinue={() => navigateTo('welcome')}
                onJumpToSection={(id) => navigateTo(id as PageId)}
              />
            )}

            {!isGateScreen && (
              <PageShell
                key={`shell-${activePage}`}
                pageId={activePage}
                onNavigate={navigateTo}
                onReplayOpening={handleReplayOpening}
              >
                {renderStoryPage()}
              </PageShell>
            )}
          </AnimatePresence>
        </main>

        <MusicController hasEntered={hasInteracted} />
      </div>
    </MotionConfig>
  );
}

export default App;
