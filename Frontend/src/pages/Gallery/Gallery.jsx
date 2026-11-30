import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../../components/Common/PageHero';
import d1Img from '../../assets/d1.png';
import d2Img from '../../assets/d2.jpg';
import d3Img from '../../assets/d3.jpg';
import d4Img from '../../assets/d4.jpg';
import d5Img from '../../assets/d5.jpg';
import d6Img from '../../assets/d6.jpg';
import g3Img from '../../assets/g3.png';
import g6Img from '../../assets/g6.png';
import destUsaImg from '../../assets/dest_usa.jpg';
import destNetherlandsImg from '../../assets/dest_netherlands.jpg';

// Exclusive Photos (Strictly NOT found in the upper destination cards)
import gallerySfUsaImg from '../../assets/gallery_sf_usa.jpg';
import galleryAmsterdamImg from '../../assets/gallery_amsterdam.jpg';
import h13Img from '../../assets/h13.png';
import t1Img from '../../assets/t1.jpg';
import g4Img from '../../assets/g4.png';
import g7Img from '../../assets/g7.jpg';
import t2Img from '../../assets/t2.jpg';
import t4Img from '../../assets/t4.jpg';
import t5Img from '../../assets/t5.jpg';
import './Gallery.css';

// 1. Destination Showcase Data
const regions = [
  'All Regions',
  'Europe',
  'Americas',
  'Middle East',
  'Asia & Far East',
  'Indian Subcontinent',
  'Island Sanctuaries'
];

const destinationList = [
  {
    id: 'usa',
    name: 'New York & California',
    country: 'United States',
    region: 'Americas',
    image: destUsaImg,
    tagline: 'Iconic Manhattan skylines, Broadway lights, and Pacific Coast horizons.',
    description: "From the electrifying energy of Manhattan's world-class theaters and soaring penthouses to the cinematic coastal cliffs of Big Sur and California's sun-drenched vineyards. Flybook crafts seamless, bespoke journeys across the United States with private aviation, luxury boutique suites, and curated VIP access.",
    highlights: ['Central Park & Broadway VIP theater access', 'Private helicopter skyline flights over Manhattan', 'Big Sur Pacific Coast Highway private touring', 'Napa Valley private vineyard tastings & stays']
  },
  {
    id: 'dubai',
    name: 'Dubai & Arabian Sands',
    country: 'United Arab Emirates',
    region: 'Middle East',
    image: g6Img,
    tagline: 'Futuristic architectural marvels, golden desert dunes, and ultra-luxury hospitality.',
    description: 'Where visionary ultra-modern architecture rises out of golden desert dunes. Dubai is a world of superlatives — from sunset vistas atop the Burj Khalifa and private yacht cruises across Palm Jumeirah, to silent stargazing evenings at luxury Bedouin desert retreats.',
    highlights: ['Burj Khalifa level 148 lounge access', 'Private Arabian desert dune safari & glamping', 'Palm Jumeirah private yacht charters', 'Dubai Marina rooftop fine dining & fountain views']
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps & Interlaken',
    country: 'Switzerland',
    region: 'Europe',
    image: d6Img,
    tagline: 'Mirror alpine lakes, pristine glaciers, and snow-crested mountain peaks.',
    description: 'Glittering glaciers, pristine alpine meadows, and classic mountain rail routes. Switzerland invites you into dramatic panoramic peaks, world-class thermal wellness resorts, and tranquil lakeside evenings under the shadow of the Matterhorn.',
    highlights: ['Glacier Express Excellence Class', 'Matterhorn sunrise panoramic cable cars', 'Boutique alpine chalets in Zermatt', 'Historic Landwasser mountain viaduct rail journey']
  },
  {
    id: 'netherlands',
    name: 'Amsterdam & The Canals',
    country: 'Netherlands',
    region: 'Europe',
    image: destNetherlandsImg,
    tagline: 'Golden Age canal houses, historic bridges, and radiant spring tulip blossoms.',
    description: 'Woven together by concentric 17th-century canals and arched stone bridges, Amsterdam is an effortless blend of historic elegance and vibrant contemporary culture. Cruise tree-lined waterways on private classic salon boats, discover golden age Dutch masters at the Rijksmuseum, and cycle past iconic windmill landscapes and blooming tulip estates.',
    highlights: ['Private classic salon boat canal cruises', 'Keukenhof spring tulip estate VIP access', 'Jordaan historic townhouse & canal walks', 'Rijksmuseum & Van Gogh masterwork docent tours']
  },
  {
    id: 'paris',
    name: 'Paris & French Riviera',
    country: 'France',
    region: 'Europe',
    image: g3Img,
    tagline: 'Haute couture, world-class art collections, and romantic Seine riverbanks.',
    description: "The timeless capital of art, gastronomy, and romance. Sip café au lait under the shadow of the Eiffel Tower, tour private galleries through the Marais, and cruise down the Seine as the city of lights illuminates at twilight.",
    highlights: ['Private Louvre & Musée d\'Orsay docent tours', 'Seine sunset champagne dinner cruise', 'Saint-Germain boutique hotel stays', 'Private day excursions to Palace of Versailles']
  },
  {
    id: 'amalfi',
    name: 'Amalfi Coast & Positano',
    country: 'Italy',
    region: 'Europe',
    image: d2Img,
    tagline: 'Sun-drenched cliffs, pastel seaside villages, and timeless Dolce Vita charm.',
    description: 'Carved into dramatic Italian limestone cliffs, the Amalfi Coast is an intoxicating blend of fragrant lemon groves, sapphire Mediterranean waters, and timeless Dolce Vita charm. Wander vertical alleys in Positano, savor cliffside dining, and cruise private grottos around Capri.',
    highlights: ['Private Riva boat charters to Capri', 'Cliffside boutique stays in Positano', 'Exclusive lemon estate tastings', 'Ravello garden concerts']
  },
  {
    id: 'kyoto',
    name: 'Kyoto & Tokyo',
    country: 'Japan',
    region: 'Asia & Far East',
    image: d3Img,
    tagline: 'Quiet bamboo groves, ancient shrines, and zen aesthetics.',
    description: 'Kyoto is the cultural heart of Japan, where thousands of classical wooden temples nestle against misty cedar mountains. Stroll historic Gion stone lanes at dusk, experience private Zen meditation with resident monks, and indulge in exquisite seasonal kaiseki.',
    highlights: ['Ryokan with private thermal baths', 'Private tea ceremony masters', 'Gion dusk geisha quarters', 'Autumn maple forest tours']
  },
  {
    id: 'maldives',
    name: 'Maldives Atolls',
    country: 'Maldives',
    region: 'Island Sanctuaries',
    image: d5Img,
    tagline: 'Pristine turquoise lagoons and overwater sanctuaries.',
    description: 'A constellation of ringed coral atolls adrift in warm cerulean waters. The Maldives represents barefoot luxury in its purest expression — wake up to gentle waves below your wooden sundeck, swim with manta rays, and dine under canopy constellations.',
    highlights: ['Overwater sunset villas', 'Scenic seaplane flights', 'Private sandbank dining', 'Coral reef preservation dives']
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan & Agra',
    country: 'India',
    region: 'Indian Subcontinent',
    image: d4Img,
    tagline: 'Golden fortresses, sunrise marble wonders, and regal royal havelis.',
    description: 'Step into a world of kings and poets. Rajasthan weaves a majestic tapestry of carved sandstone citadels, lake palaces illuminated by thousands of candles, and silent starry nights amid the sweeping Thar desert dunes, complemented by the sunrise majesty of the Taj Mahal in Agra.',
    highlights: ['Heritage palace suites in Udaipur', 'Taj Mahal sunrise private viewing', 'Private Amber Fort evening', 'Vintage royal car transfers']
  }
];

// 2. Exclusive Visual Perspectives Data (Strictly NOT found above)
const filterCategories = [
  'All',
  'Europe',
  'Americas',
  'Middle East',
  'Indian Subcontinent',
  'Island Sanctuaries'
];

const exclusivePhotos = [
  {
    id: 1,
    title: 'Golden Gate Sunset & Pacific Headlands',
    location: 'San Francisco, USA',
    region: 'Americas',
    image: gallerySfUsaImg,
    explanation: 'Perched above the Marin Headlands at golden hour, this vantage captures the iconic crimson suspension towers of the Golden Gate Bridge greeting the Pacific swell as coastal fog rolls silently through the strait.',
    insiderNote: 'Sunset catamaran sail beneath the bridge followed by private hillside wine tasting in the Marin Highlands.'
  },
  {
    id: 2,
    title: 'Historic Jordaan Canals & Arched Bridges',
    location: 'Amsterdam, Netherlands',
    region: 'Europe',
    image: galleryAmsterdamImg,
    explanation: 'A peaceful morning scene along the Brouwersgracht canal ring, featuring centuries-old Dutch Renaissance gabled brick merchant houses mirrored across still waterways lined with vintage bicycles and weeping willows.',
    insiderNote: 'Sunrise wooden salon boat cruise navigating historic locks before the morning rush.'
  },
  {
    id: 3,
    title: 'Crimson Dunes of the Arabian Desert',
    location: 'Dubai, UAE',
    region: 'Middle East',
    image: h13Img,
    explanation: "Wind-carved crests of red barchan sand dunes rippling toward the twilight horizon of the Rub' al Khali desert, untouched by city lights and bathed in ambient amber glow.",
    insiderNote: 'Bespoke desert camel trek ending at a private Bedouin campfire feast beneath the Arabian starlight.'
  },
  {
    id: 4,
    title: 'Landwasser Mountain Viaduct & Glacier Rail',
    location: 'Graubünden, Switzerland',
    region: 'Europe',
    image: t1Img,
    explanation: 'The legendary 65-meter-high curved limestone viaduct towering over the rugged Landwasser gorge, where the Glacier Express disappears seamlessly into a sheer cliffside tunnel.',
    insiderNote: 'Panoramic observation-car journey through the UNESCO Albula Railway corridor with Swiss champagne service.'
  },
  {
    id: 5,
    title: 'Taj Mahal Dawn Reflections',
    location: 'Agra, India',
    region: 'Indian Subcontinent',
    image: g4Img,
    explanation: 'First light illuminating the translucent white Makrana marble dome and soaring minarets, captured across the tranquil lotus reflecting pools before crowds enter the complex.',
    insiderNote: 'Private VIP morning entry with an architectural historian, witnessing the marble shift from pale rose to luminous gold.'
  },
  {
    id: 6,
    title: 'Pastel Cliffside Cascades of Positano',
    location: 'Amalfi Coast, Italy',
    region: 'Europe',
    image: g7Img,
    explanation: 'The vertical village of Positano cascading precipitously down Monte Comune into the cobalt Tyrrhenian Sea, adorned with bougainvillea terraces, terracotta tiles, and pastel facades.',
    insiderNote: 'Sunset cocktail aperitivo from a private cliffside terrace overlooking the sparkling coastline.'
  },
  {
    id: 7,
    title: 'Secluded Riva Haven & Tyrrhenian Coves',
    location: 'Capri & Amalfi, Italy',
    region: 'Europe',
    image: t2Img,
    explanation: 'A pristine mahogany Riva motorboat moored quietly in a secluded emerald sea cave along the Faraglioni limestone sea stacks, showcasing Italian Dolce Vita maritime elegance.',
    insiderNote: 'Full-day private wooden boat skipper to secret swimming grottos and beach clubs inaccessible by road.'
  },
  {
    id: 8,
    title: 'Amber Citadel Ramparts & Rajput Architecture',
    location: 'Jaipur, Rajasthan, India',
    region: 'Indian Subcontinent',
    image: t4Img,
    explanation: 'The fortified battlements and ornate red sandstone courtyards of Amer Fort sweeping along the Aravalli hillsides, overlooking the calm waters of Maota Lake.',
    insiderNote: 'Private twilight tour of the Sheesh Mahal (Mirror Palace) illuminated by flickering oil lamps.'
  },
  {
    id: 9,
    title: 'Cerulean Lagoon & Coral Sandbar',
    location: 'Baa Atoll, Maldives',
    region: 'Island Sanctuaries',
    image: t5Img,
    explanation: 'Pristine cerulean gradients and sugar-soft sandbars framed by warm equatorial shallows, where nurse sharks and manta rays glide gracefully across vibrant coral reefs.',
    insiderNote: 'Private sandbank breakfast drop-off by traditional Dhoni sailboat in the heart of a UNESCO biosphere reserve.'
  }
];

const Gallery = () => {
  // Destinations state
  const [activeRegion, setActiveRegion] = useState('All Regions');
  const [searchQuery, setSearchQuery] = useState('');

  // Exclusive Photo Gallery state
  const [activePhotoFilter, setActivePhotoFilter] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Filter Destinations
  const filteredDestinations = destinationList.filter(dest => {
    const matchesRegion = activeRegion === 'All Regions' || dest.region === activeRegion;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
                          dest.name.toLowerCase().includes(q) ||
                          dest.country.toLowerCase().includes(q) ||
                          dest.region.toLowerCase().includes(q) ||
                          dest.description.toLowerCase().includes(q) ||
                          (q === 'usa' && (dest.country.toLowerCase().includes('united states') || dest.name.toLowerCase().includes('new york'))) ||
                          (q === 'swiss' && dest.country.toLowerCase().includes('switzerland')) ||
                          (q === 'uae' && dest.country.toLowerCase().includes('united arab emirates')) ||
                          (q === 'holland' && dest.country.toLowerCase().includes('netherlands'));
    return matchesRegion && matchesSearch;
  });

  // Filter Exclusive Photos
  const filteredPhotos = activePhotoFilter === 'All'
    ? exclusivePhotos
    : exclusivePhotos.filter(item => item.region === activePhotoFilter);

  return (
    <div className="gallery-page">
      {/* 1. Hero */}
      <PageHero
        subtitle="VISUAL CHRONICLES & CURATED DESTINATIONS"
        title="A world worth seeing."
        tagline="From sun-drenched coastal bluffs to timeless mountain sanctuaries — explore our curated destinations and visual chronicles."
        bgImage={d1Img}
        minHeight="58vh"
        align="left"
      />

      {/* 2. Destination Showcases Section */}
      <section className="gallery-destinations-section">
        <div className="gallery-section-intro">
          <span className="gallery-section-eyebrow">CURATED DESTINATIONS</span>
          <h2 className="gallery-section-title">Where will you go next?</h2>
          <p className="gallery-section-desc">
            Handcrafted sanctuaries and timeless landscapes composed for authentic, unhurried discovery.
          </p>
        </div>

        {/* Search & Region Filters */}
        <div className="destinations-filter-container">
          <div className="dest-search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search destinations (e.g. USA, Dubai, Switzerland, Netherlands)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>

          <div className="region-pills">
            {regions.map((reg, idx) => (
              <button
                key={idx}
                className={`region-pill ${activeRegion === reg ? 'active' : ''}`}
                onClick={() => setActiveRegion(reg)}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        {/* Alternating Split Showcases */}
        <div className="destinations-list-container">
          {filteredDestinations.map((dest, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div 
                key={dest.id} 
                className={`dest-showcase-row ${isReversed ? 'row-reversed' : ''}`}
              >
                <div className="dest-showcase-img-wrap">
                  <img src={dest.image} alt={dest.name} className="dest-showcase-img" />
                  <div className="dest-showcase-badge">
                    <span>{dest.country}</span>
                  </div>
                </div>

                <div className="dest-showcase-content">
                  <span className="dest-region-tag">{dest.region}</span>
                  <h2 className="dest-title">{dest.name}</h2>
                  <p className="dest-tagline">{dest.tagline}</p>
                  <p className="dest-description">{dest.description}</p>

                  <div className="dest-highlights-list">
                    {dest.highlights.map((h, i) => (
                      <div key={i} className="dest-highlight-item">
                        <span className="bullet">✦</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="dest-explore-btn">
                    Explore {dest.name} &rarr;
                  </Link>
                </div>
              </div>
            );
          })}

          {filteredDestinations.length === 0 && (
            <div className="no-destinations-found">
              <h3>No destinations match your search.</h3>
              <p>Try searching for a different country or clear your filters.</p>
              <button onClick={() => { setActiveRegion('All Regions'); setSearchQuery(''); }} className="reset-btn">
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Exclusive Visual Perspectives Section */}
      <section className="gallery-perspectives-section">
        <div className="gallery-section-intro">
          <span className="gallery-section-eyebrow">EXCLUSIVE VISUAL PERSPECTIVES</span>
          <h2 className="gallery-section-title">Moments beyond the itinerary.</h2>
          <p className="gallery-section-desc">
            Captured moments and unseen vantage points not featured in our primary destination guides — each accompanied by the story, geographical wonder, and insider travel context behind the frame.
          </p>
        </div>

        <div className="gallery-container">
          {/* Category Filter Bar */}
          <div className="gallery-filter-bar">
            {filterCategories.map((cat, idx) => (
              <button
                key={idx}
                className={`gallery-filter-btn ${activePhotoFilter === cat ? 'active' : ''}`}
                onClick={() => setActivePhotoFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Exclusive Photo Cards Grid */}
          <div className="exclusive-photos-grid">
            {filteredPhotos.map((item) => (
              <article 
                key={item.id} 
                className="exclusive-photo-card"
                onClick={() => setSelectedPhoto(item)}
              >
                <div className="card-media-wrap">
                  <img src={item.image} alt={item.title} className="card-photo-img" loading="lazy" />
                  <div className="card-badge-pill">
                    <span>{item.location}</span>
                  </div>
                  <div className="card-hover-indicator">
                    <span>Inspect Perspective &rarr;</span>
                  </div>
                </div>

                <div className="card-body">
                  <div className="card-meta">
                    <span className="card-region-tag">{item.region}</span>
                  </div>
                  <h3 className="card-photo-title">{item.title}</h3>
                  <p className="card-explanation">{item.explanation}</p>
                  
                  <div className="card-insider-note">
                    <span className="note-icon">✦</span>
                    <span className="note-text">{item.insiderNote}</span>
                  </div>

                  <button 
                    type="button"
                    className="card-explore-trigger" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPhoto(item);
                    }}
                  >
                    View Full Perspective &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <div className="no-destinations-found">
              <h3>No perspectives match this filter.</h3>
              <p>Explore all available regions to discover more unrecorded vistas.</p>
              <button onClick={() => setActivePhotoFilter('All')} className="reset-btn">
                Show All Photos
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Bottom Call To Action Banner */}
      <section className="gallery-cta-banner">
        <div className="gallery-cta-content">
          <span className="gallery-cta-eyebrow">YOUR JOURNEY AWAITS</span>
          <h2 className="gallery-cta-title">Ready to compose your bespoke itinerary?</h2>
          <p className="gallery-cta-desc">
            Connect with a Flybook travel specialist to curate private stays, exclusive routing, and unforgettable experiences.
          </p>
          <Link to="/contact" className="gallery-cta-btn">
            Plan Your Journey &rarr;
          </Link>
        </div>
      </section>

      {/* 5. Enhanced Lightbox Modal */}
      {selectedPhoto && (
        <div className="gallery-lightbox-modal" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-content-card" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedPhoto(null)} aria-label="Close photo preview">✕</button>
            <div className="lightbox-img-column">
              <img src={selectedPhoto.image} alt={selectedPhoto.title} className="lightbox-main-img" />
            </div>
            <div className="lightbox-details-column">
              <div className="lightbox-header-tags">
                <span className="lightbox-loc-badge">{selectedPhoto.location}</span>
                <span className="lightbox-region-badge">{selectedPhoto.region}</span>
              </div>
              <h2 className="lightbox-title">{selectedPhoto.title}</h2>
              
              <div className="lightbox-explanation-box">
                <h4 className="box-heading">Perspective & Geographical Context</h4>
                <p className="lightbox-desc">{selectedPhoto.explanation}</p>
              </div>

              <div className="lightbox-insider-box">
                <h4 className="box-heading">Curated Flybook Insider Experience</h4>
                <p className="lightbox-insider">{selectedPhoto.insiderNote}</p>
              </div>

              <div className="lightbox-actions">
                <Link to="/contact" className="lightbox-cta-btn" onClick={() => setSelectedPhoto(null)}>
                  Inquire About This Destination &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
