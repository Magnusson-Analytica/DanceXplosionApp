import React, { useRef, useEffect, useState } from 'react'; 
import './HomePage.css';
import InfiniteMovingTeamCarousel from '../../features/CircularGallery/CircularGallery'; 
import ClassDetails from '../../features/classes/ClassDetails/ClassDetails'; 
import ScheduleTable from '../../features/schedule/ScheduleTable/ScheduleTable'; 
import PricingFaq from '../../features/faq/PricingFaq';
import NewGroups from '../../features/newGroups/NewGroups';
import { newGroups, FREE_CLASS_LABEL } from '../../features/newGroups/newGroupsData';
import DanceLand from '../../features/danceland/DanceLand';

// A short silent clip cut from the school's own film, with an upright version for phones.
// Visitors who save data or prefer less movement keep the first frame.
const pickHero = () => {
  const name = window.matchMedia('(max-aspect-ratio: 4/5)').matches ? 'curs-inalt' : 'curs-lat';
  const still = navigator.connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return { poster: `/hero/${name}.webp`, src: still ? undefined : `/hero/${name}.mp4` };
};

function HomePage({ openInscriere }) {
  const [hero] = useState(pickHero);
  const videoRef = useRef(null);

  // React doesn't put `muted` in the page's HTML, and phones only autoplay a muted video
  useEffect(() => {
    const video = videoRef.current;
    if (!hero.src || !video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, [hero]);

  return (
    <div className="homepage-container" id="top">
      <section className="hero-section">
        <video
          ref={videoRef}
          className="hero-background-video"
          src={hero.src}
          poster={hero.poster}
          autoPlay
          loop
          playsInline
          muted
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="video-overlay"></div>
        <div className="hero-content-wrapper">
          <h1 className="hero-title">
            <span className="title-word delay-1">ÎNCEPE</span>{' '}
            <span className="title-word accent-color-text delay-2">MIȘCAREA</span>{' '}
            <span className="title-word accent-color-text delay-3">TA.</span>
          </h1>
          <p className="hero-pitch">ACADEMIA TA DE DANS DIN SIBIU.</p>
          <div className="hero-cta-group" data-area="hero">
            <a href={newGroups[0].page} className="cta-primary-dark button-as-link">{FREE_CLASS_LABEL}</a>
            <a href="/#orarul-tau" className="cta-secondary-accent button-as-link">VEZI ORARUL</a>
          </div>
        </div>
      </section>

      <section className="circular-gallery-wrapper" data-section="team">
        <h2 className="section-heading-dark">Faceți cunoștință cu echipa Dance Xplosion</h2>
        <div className="circular-gallery-container">
          <InfiniteMovingTeamCarousel />
        </div>
      </section>

      <ClassDetails /> 

      <NewGroups openInscriere={openInscriere} />

      <DanceLand openInscriere={openInscriere} />
      
      <section id="orarul-tau"> 
        <ScheduleTable openInscriere={openInscriere} />
      </section>

      <PricingFaq />

      <section className="lxf-promo-section" id="lxf" data-section="lxf">
        <div className="lxf-content-dark">
          <h2 className="lxf-title">LXF 2027</h2>
          <p className="lxf-description">Cel mai mare festival de dans din Transilvania. Pregătește-te pentru spectacol!</p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;