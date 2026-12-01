import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Audience from './components/Audience';
import Curriculum from './components/Curriculum';
import Benefits from './components/Benefits';
import Bonus from './components/Bonus';
import Author from './components/Author';
import Pricing from './components/Pricing';
import Steps from './components/Steps';
import Faq from './components/Faq';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import MobilePayBar from './components/MobilePayBar';
import ExitIntentModal from './components/ExitIntentModal';
import ErrorBoundary from './components/ErrorBoundary';

/**
 * Section order follows the buyer's decision journey:
 *  1. Attention   – Hero: the promise, price and video
 *  2. Problem     – "Is this me?" pain points
 *  3. Solution    – Career 360° and the Plan → Learn → Verify → Grow journey
 *  4. Relevance   – Who it is for
 *  5. Proof of value – Curriculum, languages, everything included, bonus
 *  6. Trust       – Author / industry experience
 *  7. Offer       – Price with full value stack
 *  8. Ease        – How to get started in 5 steps
 *  9. Objections  – FAQ
 * 10. Action      – Final call to action
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Audience />
        <Curriculum />
        <Benefits />
        <Bonus />
        <Author />
        <Pricing />
        <Steps />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <ErrorBoundary name="Mobile pay bar">
        <MobilePayBar />
      </ErrorBoundary>
      <ErrorBoundary name="Exit popup">
        <ExitIntentModal />
      </ErrorBoundary>
    </>
  );
}
