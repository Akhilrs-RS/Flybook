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
    id: 'san-francisco-headlands',
    name: 'San Francisco & Pacific Headlands',
    location: 'San Francisco, USA',
    country: 'United States',
    region: 'Americas',
    image: gallerySfUsaImg,
    tagline: 'Crimson suspension towers greeting Pacific swells through golden-hour coastal fog.',
    description: 'Perched above the Marin Headlands at golden hour, this vantage captures the iconic crimson suspension towers of the Golden Gate Bridge greeting the Pacific swell as coastal fog rolls silently through the strait. The dramatic convergence of monumental civil engineering and rugged North Coast topography defines Northern California’s maritime spirit.',
    highlights: [
      'Sunset catamaran sail beneath the Golden Gate Bridge',
      'Private Marin Highlands wine tasting & scenic bluff overlook',
      'Helicopter skyline transfer over San Francisco Bay',
      'Sausalito waterfront dinner with panoramic city lights'
    ]
  },
  {
    id: 'amsterdam-jordaan-canals',
    name: 'Amsterdam & Jordaan Waterways',
    location: 'Amsterdam, Netherlands',
    country: 'Netherlands',
    region: 'Europe',
    image: galleryAmsterdamImg,
    tagline: 'Mirroring waterways, 17th-century merchant gables, and quiet morning bicycles.',
    description: 'A serene morning scene along the Brouwersgracht canal ring, featuring centuries-old Dutch Renaissance gabled brick merchant houses mirrored across still waterways lined with vintage bicycles and weeping willows. Away from the central avenues, the Jordaan quarter preserves the intimate village charm of Amsterdam’s Golden Age.',
    highlights: [
      'Sunrise private wooden salon boat cruise through historic locks',
      'Jordaan hidden courtyard (hofjes) private historian walk',
      'Boutique townhouse hotel suite along the Herengracht',
      'Artisan cheese and Dutch gin private masterclass'
    ]
  },
  {
    id: 'dubai-crimson-dunes',
    name: 'Rub\' al Khali Crimson Sands',
    location: 'Dubai, UAE',
    country: 'United Arab Emirates',
    region: 'Middle East',
    image: h13Img,
    tagline: 'Wind-sculpted sand dunes rippling toward silent twilight horizons.',
    description: 'Wind-carved crests of red barchan sand dunes rippling toward the twilight horizon of the Rub\' al Khali desert, untouched by city lights and bathed in ambient amber glow. As the desert cools, the sands shift from ochre to deep crimson, revealing the timeless majesty and quiet power of the Arabian wilderness.',
    highlights: [
      'Bespoke sunset camel trek across undisturbed virgin dunes',
      'Private Bedouin campfire dinner beneath canopy starlight',
      'Luxury desert pool sanctuary at Al Maha resort',
      'Astronomy & desert nocturnal wildlife guided safari'
    ]
  },
  {
    id: 'swiss-landwasser-viaduct',
    name: 'Landwasser Viaduct & Rhaetian Rail',
    location: 'Graubünden, Switzerland',
    country: 'Switzerland',
    region: 'Europe',
    image: t1Img,
    tagline: 'Engineering marvels arching over rugged alpine gorges into sheer rock faces.',
    description: 'The legendary 65-meter-high curved limestone viaduct towering over the rugged Landwasser gorge, where the Glacier Express disappears seamlessly into a sheer cliffside tunnel. Constructed in 1902 without scaffolding, this UNESCO World Heritage railway structure represents one of the greatest feats of mountain transit ever achieved.',
    highlights: [
      'Excellence Class Glacier Express panoramic rail journey',
      'Private balcony suite in historic St. Moritz palace hotel',
      'Engadin valley alpine rail pass & guided viaduct trail',
      'High-altitude thermal spa evening overlooking the peaks'
    ]
  },
  {
    id: 'agra-taj-mahal-dawn',
    name: 'Taj Mahal Lotus Dawn Reflections',
    location: 'Agra, India',
    country: 'India',
    region: 'Indian Subcontinent',
    image: g4Img,
    tagline: 'Translucent white marble luminous against tranquil morning lotus pools.',
    description: 'First light illuminating the translucent white Makrana marble dome and soaring minarets, captured across the tranquil lotus reflecting pools before crowds enter the complex. Built by Emperor Shah Jahan in memory of Mumtaz Mahal, the monument undergoes subtle chromatic shifts throughout the morning from pale blush to brilliant alabaster.',
    highlights: [
      'Private VIP dawn entry before general monument opening',
      'Accompanied by renowned Mughal architectural historian',
      'Yamuna river sunset boat perspective behind the mausoleum',
      'Luxury terrace suite with unobstructed Taj Mahal views'
    ]
  },
  {
    id: 'positano-cliffside-cascades',
    name: 'Positano Pastel Cliffside Cascades',
    location: 'Amalfi Coast, Italy',
    country: 'Italy',
    region: 'Europe',
    image: g7Img,
    tagline: 'Bougainvillea terraces tumbling down sheer limestone into cobalt seas.',
    description: 'The vertical village of Positano cascading precipitously down Monte Comune into the cobalt Tyrrhenian Sea, adorned with bougainvillea terraces, terracotta tiles, and pastel facades. Steep stairways and fragrant lemon pergolas weave between ancient fisherman houses transformed into world-class seaside retreats.',
    highlights: [
      'Sunset aperitivo from a private cliffside villa terrace',
      'Amalfi Coast Path of the Gods private trekking guide',
      'Cliffside Michelin-starred dining overlooking the illuminated bay',
      'Private vintage Fiat 500 scenic coastal drive'
    ]
  },
  {
    id: 'capri-riva-secluded-haven',
    name: 'Capri & Faraglioni Riva Coves',
    location: 'Capri & Amalfi, Italy',
    country: 'Italy',
    region: 'Europe',
    image: t2Img,
    tagline: 'Handcrafted mahogany yachts moored in emerald grottos under limestone stacks.',
    description: 'A pristine mahogany Riva motorboat moored quietly in a secluded emerald sea cave along the Faraglioni limestone sea stacks, showcasing Italian Dolce Vita maritime elegance. Accessible only by sea, these hidden grottos offer crystalline waters sheltered from the open Mediterranean swell.',
    highlights: [
      'Full-day private classic Riva boat charter with skipper',
      'Secret swimming grottos and sea cave exploration',
      'Reserved waterfront table at iconic Capri beach clubs',
      'Champagne and local Amalfi seafood served on deck'
    ]
  },
  {
    id: 'jaipur-amber-citadel',
    name: 'Amber Citadel & Aravalli Ridges',
    location: 'Jaipur, Rajasthan, India',
    country: 'India',
    region: 'Indian Subcontinent',
    image: t4Img,
    tagline: 'Carved red sandstone fortifications surveying misty Aravalli ridges.',
    description: 'The fortified battlements and ornate red sandstone courtyards of Amer Fort sweeping along the Aravalli hillsides, overlooking the calm waters of Maota Lake. Blending Hindu and Mughal architectural motifs, the fortress encloses the dazzling Sheesh Mahal (Mirror Palace) where thousands of concave mirrors reflect torchlight into starfields.',
    highlights: [
      'Private torchlit evening tour of the Sheesh Mahal',
      'Sunrise hot air balloon flight over Amber Fort ramparts',
      'Royal family heritage palace suite stay in Jaipur',
      'Traditional Rajasthani royal dining with live sitar recital'
    ]
  },
  {
    id: 'maldives-baa-atoll-lagoon',
    name: 'Baa Atoll Shallows & Sandbars',
    location: 'Baa Atoll, Maldives',
    country: 'Maldives',
    region: 'Island Sanctuaries',
    image: t5Img,
    tagline: 'Sugar-soft sandbars adrift in warm, untouched equatorial shallows.',
    description: 'Pristine cerulean gradients and sugar-soft sandbars framed by warm equatorial shallows, where nurse sharks and manta rays glide gracefully across vibrant coral reefs. Located within a UNESCO Biosphere Reserve, Hanifaru Bay hosts one of the planet\'s largest gatherings of oceanic manta rays feeding on rich plankton blooms.',
    highlights: [
      'Private sandbank breakfast drop-off by traditional Dhoni',
      'Guided marine biologist snorkel with manta rays in Hanifaru Bay',
      'Sunset catamaran cruise with dolphin pod encounters',
      'Under-the-stars private overwater villa dining'
    ]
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

      {/* 3. Exclusive Visual Perspectives Section (Continuation Showcase) */}
      <section className="gallery-perspectives-section">
        <div className="gallery-section-intro">
          <span className="gallery-section-eyebrow">CONTINUED PERSPECTIVES · UNSEEN HORIZONS</span>
          <h2 className="gallery-section-title">Moments beyond the itinerary.</h2>
          <p className="gallery-section-desc">
            An editorial continuation of captured moments, hidden sanctuaries, and rare vantages around the world — complete with the stories, geographical wonder, and insider travel context behind each frame.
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

          {/* Alternating Split Showcases (Matching Section Above) */}
          <div className="destinations-list-container">
            {filteredPhotos.map((item, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div 
                  key={item.id} 
                  className={`dest-showcase-row ${isReversed ? 'row-reversed' : ''}`}
                >
                  <div 
                    className="dest-showcase-img-wrap cursor-pointer"
                    onClick={() => setSelectedPhoto(item)}
                    title="Click to view full-resolution perspective"
                  >
                    <img src={item.image} alt={item.name} className="dest-showcase-img" />
                    <div className="dest-showcase-badge">
                      <span>{item.location}</span>
                    </div>
                    <div className="dest-showcase-preview-pill">
                      <span>🔍 View Perspective</span>
                    </div>
                  </div>

                  <div className="dest-showcase-content">
                    <span className="dest-region-tag">{item.region}</span>
                    <h2 className="dest-title">{item.name}</h2>
                    <p className="dest-tagline">{item.tagline}</p>
                    <p className="dest-description">{item.description}</p>

                    <div className="dest-highlights-list">
                      {item.highlights.map((h, i) => (
                        <div key={i} className="dest-highlight-item">
                          <span className="bullet">✦</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="dest-showcase-actions">
                      <Link to="/contact" className="dest-explore-btn">
                        Explore {item.name.split('&')[0].trim()} Itinerary &rarr;
                      </Link>
                      <button
                        type="button"
                        className="dest-preview-action-btn"
                        onClick={() => setSelectedPhoto(item)}
                      >
                        Inspect Story & Photo &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredPhotos.length === 0 && (
              <div className="no-destinations-found">
                <h3>No perspectives match this filter.</h3>
                <p>Explore all available regions to discover more unrecorded vistas.</p>
                <button onClick={() => setActivePhotoFilter('All')} className="reset-btn">
                  Show All Perspectives
                </button>
              </div>
            )}
          </div>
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
              <img src={selectedPhoto.image} alt={selectedPhoto.name || selectedPhoto.title} className="lightbox-main-img" />
            </div>
            <div className="lightbox-details-column">
              <div className="lightbox-header-tags">
                <span className="lightbox-loc-badge">{selectedPhoto.location}</span>
                <span className="lightbox-region-badge">{selectedPhoto.region}</span>
              </div>
              <h2 className="lightbox-title">{selectedPhoto.name || selectedPhoto.title}</h2>
              {selectedPhoto.tagline && (
                <p className="lightbox-tagline">{selectedPhoto.tagline}</p>
              )}
              
              <div className="lightbox-explanation-box">
                <h4 className="box-heading">Perspective & Geographical Context</h4>
                <p className="lightbox-desc">{selectedPhoto.description || selectedPhoto.explanation}</p>
              </div>

              {selectedPhoto.highlights && selectedPhoto.highlights.length > 0 && (
                <div className="lightbox-insider-box">
                  <h4 className="box-heading">Curated Flybook Insider Experience</h4>
                  <div className="lightbox-highlights-list">
                    {selectedPhoto.highlights.map((h, i) => (
                      <div key={i} className="lightbox-highlight-bullet">
                        <span className="bullet">✦</span>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="lightbox-actions">
                <Link to="/contact" className="lightbox-cta-btn" onClick={() => setSelectedPhoto(null)}>
                  Inquire About This Itinerary &rarr;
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
