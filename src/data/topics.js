export const topicCatalog = [
  {
    slug: 'planets',
    title: 'Planets',
    hero: 'Discover the worlds orbiting our Sun, from rocky inner planets to majestic gas giants.',
    intro:
      'Planets are fascinating worlds shaped by gravity, atmosphere, and history. Each one tells a different chapter of how a solar system forms and evolves.',
    highlights: [
      {
        title: 'Mercury',
        text: 'The smallest planet in our solar system, Mercury is a scorched world with extreme temperature swings and a heavily cratered surface.',
      },
      {
        title: 'Venus',
        text: 'Venus hides beneath a thick atmosphere of carbon dioxide, making it the hottest planet and a dramatic example of a runaway greenhouse effect.',
      },
      {
        title: 'Mars',
        text: 'Mars is a cold, dusty world with giant volcanoes, deep canyons, and strong evidence that liquid water once flowed across its surface.',
      },
      {
        title: 'Jupiter',
        text: 'Jupiter is the largest planet in our solar system, a stormy giant wrapped in colorful bands and guarded by its famous Great Red Spot.',
      },
    ],
    facts: [
      'The four inner planets are rocky worlds with solid surfaces.',
      'The outer planets are gas and ice giants with thick atmospheres and many moons.',
      'Planet formation begins in a disk of dust and gas around a young star.',
    ],
    observingTips: [
      'Venus is often the brightest object in the evening or morning sky.',
      'Jupiter and Saturn are excellent targets for binoculars and small telescopes.',
      'Mars is easiest to spot when it is closest to Earth during opposition.',
    ],
    subtopics: [
      {
        slug: 'mercury',
        title: 'Mercury',
        summary: 'The swift, cratered world closest to the Sun.',
        overview:
          'Mercury is the smallest planet and the fastest-moving world in our solar system. Its barren surface is covered with impact craters and cliffs, while its days and nights are extreme in temperature.',
        facts: ['Mercury has almost no atmosphere.', 'A day on Mercury lasts about 176 Earth days.', 'It has a large iron core relative to its size.'],
        observing: ['Look for Mercury near the horizon shortly after sunset or before sunrise.', 'The best view is when it is at greatest elongation.'],
        image: 'images/topics/mercury.webp',
      },
      {
        slug: 'venus',
        title: 'Venus',
        summary: 'The bright, cloud-shrouded planet with a crushing atmosphere.',
        overview:
          'Venus is wrapped in thick clouds of carbon dioxide and sulfuric acid, making it the hottest planet by surface temperature. It shines brilliantly in the sky because it reflects sunlight very efficiently.',
        facts: ['Venus rotates backward compared with most planets.', 'Its surface is hotter than Mercury despite being farther from the Sun.', 'The atmosphere is pressure-cooker dense.'],
        observing: ['Venus is often the brightest object after the Moon.', 'Use binoculars to note its steady brilliance near sunrise or sunset.'],
        image: 'images/topics/venus.webp',
      },
      {
        slug: 'mars',
        title: 'Mars',
        summary: 'The dusty red world that still fuels our imagination.',
        overview:
          'Mars is a cold desert world with giant volcanoes, canyons, and evidence that water once flowed on its surface. It remains one of the best places to imagine life beyond Earth.',
        facts: ['Mars has the largest volcano in the solar system, Olympus Mons.', 'Dust storms can grow large enough to encircle the planet.', 'It has polar ice caps made of water and carbon dioxide.'],
        observing: ['Mars is easiest to see during opposition.', 'A small telescope can reveal a small orange-red disk.'],
        image: 'images/topics/mars.webp',
      },
      {
        slug: 'jupiter',
        title: 'Jupiter',
        summary: 'The giant storm world with dozens of moons.',
        overview:
          'Jupiter is a gas giant with colorful bands, a powerful magnetic field, and the legendary Great Red Spot. It is a great planet for beginner astronomers because its moons and cloud bands are easy to see.',
        facts: ['Jupiter has at least 95 known moons.', 'The Great Red Spot has raged for centuries.', 'It is mostly hydrogen and helium.'],
        observing: ['Jupiter is visible for much of the year.', 'A small telescope will reveal its moons changing position over hours.'],
        image: 'images/topics/jupiter.webp',
      },
      {
        slug: 'saturn',
        title: 'Saturn',
        summary: 'The ringed wonder that seems almost unreal.',
        overview:
          'Saturn is known for its vast, beautiful rings made of ice and rock. Its moon Titan is one of the most intriguing places in the solar system.',
        facts: ['Saturn is less dense than water.', 'Its rings stretch across enormous distances.', 'Titan has a thick atmosphere and lakes of liquid methane.'],
        observing: ['Saturn is a classic telescope target.', 'The rings are best seen when the planet is tilted toward Earth.'],
        image: 'images/topics/saturn.webp',
      },
      {
        slug: 'uranus',
        title: 'Uranus',
        summary: 'A pale ice giant that rolls on its side.',
        overview:
          'Uranus is an ice giant with a faint ring system and a unique axis that causes extreme seasonal changes. Its blue-green color comes from methane in the atmosphere.',
        facts: ['Uranus is tilted so far it essentially rolls around the Sun.', 'Its atmosphere contains methane.', 'It has many icy moons.'],
        observing: ['Uranus is best observed with binoculars or a telescope.', 'Use a star chart to locate its position each season.'],
        image: 'images/topics/uranus.webp',
      },
      {
        slug: 'neptune',
        title: 'Neptune',
        summary: 'The windy blue ice giant at the edge of the solar system.',
        overview:
          'Neptune is a deep blue world marked by supersonic winds and storms. It is the farthest major planet from the Sun and one of the most dynamic worlds in our system.',
        facts: ['Neptune has the fastest winds in the solar system.', 'It takes about 165 years to orbit the Sun.', 'Its moon Triton orbits backward.'],
        observing: ['Neptune is a challenge for backyard astronomy but is visible with a telescope.', 'Observing its small disk is often more rewarding than trying to see detail.'],
        image: 'images/topics/neptune.webp',
      },
      {
        slug: 'pluto',
        title: 'Pluto',
        summary: 'The dwarf planet of the distant Kuiper Belt.',
        overview:
          'Pluto is a small dwarf planet with a heart-shaped glacier and a surprisingly active geology. It is one of the most fascinating worlds in the outer solar system.',
        facts: ['Pluto has a moon named Charon.', 'It has a thin atmosphere that freezes and thaws.', 'It orbits beyond Neptune in the Kuiper Belt.'],
        observing: ['Pluto is very hard to spot without a telescope.', 'It is best appreciated through images from spacecraft rather than visual observation.'],
        image: 'images/topics/pluto.webp',
      },
      {
        slug: 'exoplanets',
        title: 'Exoplanets',
        summary: 'Worlds orbiting stars beyond our solar system.',
        overview:
          'Exoplanets are planets outside our solar system, discovered by watching stars dim or wobble. Some are gas giants, while others are rocky worlds in habitable zones.',
        facts: ['More than 5,000 exoplanets have been confirmed.', 'Many are found with the transit method.', 'Some exoplanets orbit two stars, like a real-life Tatooine.'],
        observing: ['Most exoplanets are detected indirectly, not seen directly.', 'Follow active missions like TESS and JWST to track new discoveries.'],
        image: 'images/topics/neptune.webp',
      },
      {
        slug: 'super-earths',
        title: 'Super-Earths',
        summary: 'Rocky exoplanets larger than Earth but smaller than Neptune.',
        overview:
          'Super-Earths are one of the most common planet types discovered so far. They may be rocky, water-rich, or covered by thick atmospheres.',
        facts: ['Super-Earth does not mean Earth-like.', 'They can range widely in temperature and composition.', 'Some may have dense atmospheres unlike Earth.'],
        observing: ['Astronomers study their atmospheres with transit spectroscopy.', 'Candidate habitability depends on star type and orbital distance.'],
        image: 'images/topics/mars.webp',
      },
      {
        slug: 'hot-jupiters',
        title: 'Hot Jupiters',
        summary: 'Gas giants orbiting extremely close to their stars.',
        overview:
          'Hot Jupiters are giant planets with very short orbital periods, often just a few days. Their high temperatures produce dynamic atmospheres and strong winds.',
        facts: ['Some hot Jupiters are tidally locked.', 'Their atmospheres can exceed 1,000°C.', 'They were among the first exoplanets discovered.'],
        observing: ['Hot Jupiters are easier to detect because they cause stronger transit signals.', 'Space telescopes help map temperature differences across their atmospheres.'],
        image: 'images/topics/jupiter.webp',
      },
    ],
  },
  {
    slug: 'stars',
    title: 'Stars',
    hero: 'Stars are the engines of the universe, fusing light and heat into the fabric of galaxies.',
    intro:
      'Stars begin as clouds of gas and dust, then ignite when gravity compresses them enough for nuclear fusion to begin. Their lives can last billions of years and end in spectacular ways.',
    highlights: [
      {
        title: 'Birth of a Star',
        text: 'Stars form inside molecular clouds where gravity pulls material together until the core becomes hot and dense enough to shine.',
      },
      {
        title: 'Main Sequence',
        text: 'Most stars spend the majority of their lives fusing hydrogen into helium in a stable phase that can last for billions of years.',
      },
      {
        title: 'Supernovae',
        text: 'Massive stars end their lives in supernova explosions that scatter heavy elements across space and can form neutron stars or black holes.',
      },
    ],
    facts: [
      'The Sun is a typical middle-aged star that provides light and energy for Earth.',
      'Stars are classified by color, temperature, size, and brightness.',
      'Some stars are so massive that they burn through their fuel quickly and die young.',
    ],
    observingTips: [
      'A dark sky away from city lights makes it easier to see star patterns and color differences.',
      'The Pleiades and Orion are beginner-friendly star clusters and constellations.',
      'Use a star chart to learn the sky gradually rather than trying to memorize everything at once.',
    ],
    subtopics: [
      {
        slug: 'sun',
        title: 'The Sun',
        summary: 'Our star, the source of light and life on Earth.',
        overview:
          'The Sun is a middle-aged yellow dwarf star whose energy powers weather, climate, and nearly all life on Earth. It is a nearby laboratory for understanding stars across the universe.',
        facts: ['The Sun is about 4.6 billion years old.', 'It fuses hydrogen into helium in its core.', 'It produces solar flares and sunspots.'],
        observing: ['Never look at the Sun directly without proper solar filters.', 'Use eclipse glasses or a solar telescope for safe views.'],
        image: 'images/topics/sun.webp',
      },
      {
        slug: 'red-giant',
        title: 'Red Giant',
        summary: 'A star in its late, swollen phase.',
        overview:
          'A red giant forms when a star has burned through much of its hydrogen and begins to expand. The surface cools while the star grows dramatically in size.',
        facts: ['Red giants can become hundreds of times larger than the Sun.', 'They are often found in the later stages of stellar evolution.', 'Some eventually shed their outer layers to form planetary nebulae.'],
        observing: ['Red giants are often visible to the naked eye in the right constellations.', 'Their orange-red color stands out against cooler backgrounds.'],
        image: 'images/topics/red-giant.webp',
      },
      {
        slug: 'neutron-star',
        title: 'Neutron Star',
        summary: 'The ultra-dense remains of a massive star.',
        overview:
          'Neutron stars are incredibly compact remnants left behind after a supernova. They can spin rapidly and beam radiation across space like cosmic lighthouses.',
        facts: ['A neutron star packs more mass than the Sun into a city-sized object.', 'Some spin hundreds of times per second.', 'They are powerful sources of radio and X-ray pulses.'],
        observing: ['Neutron stars are usually discovered through their radiation, not direct sight.', 'Pulsars are the best-known example.'],
        image: 'images/topics/neutron-star.webp',
      },
      {
        slug: 'binary-star',
        title: 'Binary Stars',
        summary: 'Two stars orbiting each other in a shared dance.',
        overview:
          'Many stars are born in pairs or groups. Binary stars help astronomers measure mass, study stellar evolution, and even discover exoplanets.',
        facts: ['Some binaries can eclipse each other from our viewpoint.', 'They can transfer material between stars.', 'Einstein predicted important effects from close binary systems.'],
        observing: ['Many are visible through binoculars or small telescopes.', 'Look for stars that appear as one point but have shifted brightness over time.'],
        image: 'images/topics/binary-star.webp',
      },
      {
        slug: 'white-dwarf',
        title: 'White Dwarf',
        summary: 'The dense remnant core of a Sun-like star.',
        overview:
          'A white dwarf is what remains after a medium-mass star sheds its outer layers. It is extremely dense and slowly cools over billions of years.',
        facts: ['A white dwarf can pack solar mass into Earth-size volume.', 'It has no ongoing fusion in its core.', 'Many white dwarfs are found in binary systems.'],
        observing: ['White dwarfs are usually too faint for casual naked-eye viewing.', 'They are studied through spectroscopy and binary star measurements.'],
        image: 'images/topics/sun.webp',
      },
      {
        slug: 'protostar',
        title: 'Protostar',
        summary: 'A young star still gathering mass from a gas cloud.',
        overview:
          'Protostars form in collapsing molecular clouds before hydrogen fusion fully ignites. Jets and disks around protostars reveal active star birth.',
        facts: ['Protostars are often hidden in dusty nebulae.', 'Accretion disks feed material onto the young star.', 'Powerful jets can shape nearby gas clouds.'],
        observing: ['Protostar regions are best studied in infrared light.', 'Orion is one of the nearest star-forming laboratories.'],
        image: 'images/topics/orion-nebula.webp',
      },
      {
        slug: 'brown-dwarf',
        title: 'Brown Dwarf',
        summary: 'Objects between planets and stars in mass.',
        overview:
          'Brown dwarfs are often called failed stars because they are too small to sustain full hydrogen fusion, yet more massive than giant planets.',
        facts: ['Brown dwarfs can fuse deuterium early in life.', 'They cool and fade with age.', 'Their atmospheres can resemble giant planets.'],
        observing: ['Brown dwarfs are usually detected in infrared surveys.', 'Nearby examples are key targets for atmospheric studies.'],
        image: 'images/topics/neutron-star.webp',
      },
    ],
  },
  {
    slug: 'galaxies',
    title: 'Galaxies',
    hero: 'Galaxies are vast island universes made of stars, gas, dust, and dark matter.',
    intro:
      'The universe is filled with billions of galaxies, each one holding millions or trillions of stars. Our own Milky Way is just one of countless cosmic cities.',
    highlights: [
      {
        title: 'Milky Way',
        text: 'Our home galaxy is a barred spiral that stretches across the sky as the Milky Way band we see on dark nights.',
      },
      {
        title: 'Andromeda',
        text: 'Andromeda is the nearest large galaxy to our own, and it is slowly moving toward the Milky Way in a future collision.',
      },
      {
        title: 'Galaxy Types',
        text: 'Galaxies come in spiral, elliptical, and irregular forms, each shaped by age, composition, and gravitational history.',
      },
    ],
    facts: [
      'Many galaxies contain supermassive black holes at their centers.',
      'Galaxy clusters are the largest gravitationally bound structures in the universe.',
      'Light from distant galaxies can take billions of years to reach us.',
    ],
    observingTips: [
      'The Milky Way is best seen from very dark skies in the summer and winter months.',
      'A pair of binoculars can reveal star clouds and the glow of the galactic plane.',
      'Long-exposure photography can reveal nebulae and star fields that are invisible to the naked eye.',
    ],
    subtopics: [
      {
        slug: 'milky-way',
        title: 'Milky Way',
        summary: 'Our home galaxy and the starfield overhead.',
        overview:
          'The Milky Way is a barred spiral galaxy containing hundreds of billions of stars, immense clouds of gas, and a central bulge rich with older stars.',
        facts: ['The Sun sits in one of its spiral arms.', 'The Milky Way is about 100,000 light-years across.', 'It contains a supermassive black hole at the center.'],
        observing: ['The Milky Way is easiest to see from a dark location.', 'Look for the bright band of stars stretching across the sky on moonless nights.'],
        image: 'images/topics/milky-way.webp',
      },
      {
        slug: 'andromeda',
        title: 'Andromeda',
        summary: 'The nearest large galaxy to our own.',
        overview:
          'Andromeda is a spiral galaxy that will eventually merge with the Milky Way. It is one of the most distant objects visible to the naked eye under very dark skies.',
        facts: ['Andromeda is about 2.5 million light-years away.', 'It contains roughly one trillion stars.', 'Its future collision with the Milky Way will happen billions of years from now.'],
        observing: ['Andromeda is a great target for binoculars or a small telescope.', 'It looks like a fuzzy oval under dark skies.'],
        image: 'images/topics/andromeda.webp',
      },
      {
        slug: 'whirlpool',
        title: 'Whirlpool Galaxy',
        summary: 'A classic spiral galaxy with a dramatic arm structure.',
        overview:
          'The Whirlpool Galaxy is a striking example of a spiral galaxy interacting with a smaller neighbor. It is one of the most photographed galaxies in astronomy.',
        facts: ['It is about 31 million light-years away.', 'Its spiral arms are rich with star formation.', 'It has a nearby companion galaxy that is distorting its shape.'],
        observing: ['A small telescope can show it as a faint glow.', 'Long exposure photography reveals its delicate spiral structure.'],
        image: 'images/topics/whirlpool.webp',
      },
      {
        slug: 'elliptical-galaxy',
        title: 'Elliptical Galaxies',
        summary: 'Smooth, rounded galaxies dominated by older stars.',
        overview:
          'Elliptical galaxies range from giant spheroids to compact dwarfs. They tend to have less gas and dust, so star formation is often much lower than in spirals.',
        facts: ['Many giant ellipticals sit at cluster centers.', 'They contain mostly older, redder stars.', 'They often form through major galaxy mergers.'],
        observing: ['Large ellipticals appear as diffuse glows in moderate telescopes.', 'Dark skies improve contrast for faint outer halos.'],
        image: 'images/topics/andromeda.webp',
      },
      {
        slug: 'irregular-galaxy',
        title: 'Irregular Galaxies',
        summary: 'Galaxies without a defined spiral or elliptical shape.',
        overview:
          'Irregular galaxies are often rich in gas and active star formation. Their shapes can be distorted by gravitational interactions with nearby galaxies.',
        facts: ['The Magellanic Clouds are irregular galaxies.', 'They can be smaller than major spirals.', 'Interactions can trigger bursts of star birth.'],
        observing: ['The Large and Small Magellanic Clouds are southern-sky highlights.', 'Binoculars reveal bright clusters and nebulae inside them.'],
        image: 'images/topics/milky-way.webp',
      },
      {
        slug: 'sombrero-galaxy',
        title: 'Sombrero Galaxy',
        summary: 'A bright galaxy with a striking dust lane and central bulge.',
        overview:
          'The Sombrero Galaxy combines features of spirals and ellipticals, with a bright central bulge and a sharp dust ring that gives it a hat-like profile.',
        facts: ['It lies about 31 million light-years away.', 'Its large bulge hints at a massive central black hole.', 'It is cataloged as M104.'],
        observing: ['Under good conditions, small telescopes show a bright elongated core.', 'Larger apertures reveal its dark equatorial dust lane.'],
        image: 'images/topics/whirlpool.webp',
      },
    ],
  },
  {
    slug: 'nebulae',
    title: 'Nebulae',
    hero: 'Nebulae are glowing clouds of gas and dust where stars are born and where cosmic beauty is revealed.',
    intro:
      'Nebulae can be birthplaces of stars, remnants of dead stars, or simply vast clouds illuminated by nearby energy. They are among the most photogenic objects in the night sky.',
    highlights: [
      {
        title: 'Emission Nebulae',
        text: 'These nebulae glow because nearby stars ionize their gas, making them shine with vivid red, blue, and green colors.',
      },
      {
        title: 'Reflection Nebulae',
        text: 'Reflection nebulae scatter light from nearby stars, often appearing blue because of the way dust reflects shorter wavelengths.',
      },
      {
        title: 'Planetary Nebulae',
        text: 'When Sun-like stars die, they can shed their outer layers into space and create beautiful, glowing shells called planetary nebulae.',
      },
    ],
    facts: [
      'The Orion Nebula is one of the best-known star-forming regions visible from Earth.',
      'Nebulae are often the result of stellar life cycles, from birth to death.',
      'Some nebulae are so large they span light-years across space.',
    ],
    observingTips: [
      'Nebulae often require darker skies and a telescope to see clearly.',
      'Binoculars can reveal bright nebulae like Orion, especially when the sky is moonless.',
      'Try observing during a new moon to maximize contrast for faint objects.',
    ],
    subtopics: [
      {
        slug: 'orion-nebula',
        title: 'Orion Nebula',
        summary: 'A bright stellar nursery in the sword of Orion.',
        overview:
          'The Orion Nebula is one of the most famous star-forming regions in the sky. It glows because newborn stars heat the surrounding gas and dust.',
        facts: ['It is about 1,344 light-years away.', 'It contains thousands of young stars.', 'It is visible with binoculars from dark skies.'],
        observing: ['The Orion Nebula is a classic beginner target.', 'Use binoculars or a small telescope to see its misty glow.'],
        image: 'images/topics/orion-nebula.webp',
      },
      {
        slug: 'crab-nebula',
        title: 'Crab Nebula',
        summary: 'The expanding wreckage of a historical supernova.',
        overview:
          'The Crab Nebula is the remains of a supernova seen by Chinese astronomers in 1054 CE. Its structure is rich with filaments and energetic particles.',
        facts: ['The nebula is about 6,500 light-years away.', 'It contains a rapidly spinning pulsar.', 'Its filaments glow with ionized gas.'],
        observing: ['It is a rewarding target in autumn evenings.', 'A telescope is needed to appreciate its structure.'],
        image: 'images/topics/crab-nebula.webp',
      },
      {
        slug: 'eagle-nebula',
        title: 'Eagle Nebula',
        summary: 'A glowing cloud where new stars are forming.',
        overview:
          'The Eagle Nebula is known for the Pillars of Creation, giant columns of gas and dust where stars are being born. It is one of the most iconic images in astronomy.',
        facts: ['It lies about 7,000 light-years away.', 'The pillars are sculpted by intense ultraviolet radiation.', 'It is part of the Serpens Cauda region.'],
        observing: ['The Eagle Nebula is a deep-sky object best captured in photographs.', 'A telescope under dark skies can show a faint haze.'],
        image: 'images/topics/eagle-nebula.webp',
      },
      {
        slug: 'horsehead-nebula',
        title: 'Horsehead Nebula',
        summary: 'A dark nebula silhouetted against glowing hydrogen gas.',
        overview:
          'The Horsehead Nebula is a famous dark cloud in Orion. Its horse-head shape comes from dense dust blocking the bright emission nebula behind it.',
        facts: ['It lies roughly 1,500 light-years away.', 'It is part of the Orion Molecular Cloud Complex.', 'Its form is sculpted by stellar radiation and winds.'],
        observing: ['Visual observation is challenging and benefits from large telescopes.', 'Astrophotography reveals its iconic shape more clearly.'],
        image: 'images/topics/orion-nebula.webp',
      },
      {
        slug: 'ring-nebula',
        title: 'Ring Nebula',
        summary: 'A classic planetary nebula in the constellation Lyra.',
        overview:
          'The Ring Nebula is a glowing shell of gas ejected by a dying Sun-like star. Its donut-like appearance makes it a favorite target for amateur telescopes.',
        facts: ['It is cataloged as M57.', 'A white dwarf remnant sits at its center.', 'It is about 2,500 light-years away.'],
        observing: ['Even small telescopes can show its ring shape under dark skies.', 'Higher magnification helps reveal structure in the shell.'],
        image: 'images/topics/crab-nebula.webp',
      },
      {
        slug: 'helix-nebula',
        title: 'Helix Nebula',
        summary: 'A nearby planetary nebula often called the Eye of God.',
        overview:
          'The Helix Nebula is one of the closest planetary nebulae to Earth. Its layered glow reveals expanding gas shed by a dying Sun-like star.',
        facts: ['It is about 650 light-years away.', 'Its central star is becoming a white dwarf.', 'It spans several light-years in diameter.'],
        observing: ['Best viewed from dark locations with wide-field telescopes.', 'Narrowband filters can improve contrast.'],
        image: 'images/topics/eagle-nebula.webp',
      },
    ],
  },
  {
    slug: 'black-holes',
    title: 'Black Holes',
    hero: 'Black holes are extreme objects where gravity dominates spacetime and pushes physics to its limits.',
    intro:
      'Black holes form when enough mass is compressed into a tiny region, creating an event horizon where escape velocity exceeds the speed of light. They shape galaxies, power jets, and help test relativity.',
    highlights: [
      {
        title: 'Stellar-mass black holes',
        text: 'Formed from massive stars after supernova collapse, these black holes are typically a few to dozens of solar masses.',
      },
      {
        title: 'Supermassive black holes',
        text: 'Found at galaxy centers, these giants can reach millions or billions of solar masses and influence galactic evolution.',
      },
      {
        title: 'Event horizons',
        text: 'The event horizon marks the boundary beyond which light cannot escape, making black holes observationally indirect.',
      },
    ],
    facts: [
      'The first black hole image (M87*) was released in 2019 by the Event Horizon Telescope.',
      'Most large galaxies appear to host a central supermassive black hole.',
      'Black holes can be detected by their gravity, accretion disks, and high-energy emissions.',
    ],
    observingTips: [
      'You cannot see a black hole directly, but you can observe nearby stars and glowing accretion gas.',
      'Follow observatories like Chandra, EHT, and JWST for black hole updates.',
      'Planetarium software helps track targets like Sagittarius A* region in the Milky Way.',
    ],
    subtopics: [
      {
        slug: 'stellar-black-hole',
        title: 'Stellar Black Hole',
        summary: 'A black hole formed from the collapse of a massive star.',
        overview:
          'When a very massive star exhausts its fuel, its core can collapse under gravity and form a stellar black hole. These objects are often found in binary systems with X-ray emissions.',
        facts: ['Typical masses are around 3 to tens of Suns.', 'They are often discovered through companion-star motion.', 'Some launch relativistic jets.'],
        observing: ['X-ray binaries are key stellar black hole targets.', 'Spectroscopy of companion stars helps estimate black hole mass.'],
        image: 'images/topics/neutron-star.webp',
      },
      {
        slug: 'supermassive-black-hole',
        title: 'Supermassive Black Hole',
        summary: 'A galactic-center giant with millions to billions of solar masses.',
        overview:
          'Supermassive black holes sit near galaxy centers and can drive active galactic nuclei. Their growth is linked to galaxy mergers and long-term accretion of gas.',
        facts: ['Sagittarius A* is the Milky Way’s central black hole.', 'M87* was the first imaged black hole shadow.', 'They regulate star formation through energetic feedback.'],
        observing: ['Radio interferometry enables horizon-scale imaging.', 'Star orbits near galaxy centers provide strong evidence for central massive objects.'],
        image: 'images/topics/milky-way.webp',
      },
      {
        slug: 'event-horizon',
        title: 'Event Horizon',
        summary: 'The boundary where escape requires faster than light travel.',
        overview:
          'The event horizon defines the point of no return around a black hole. Outside it, matter can still orbit; inside it, all future paths lead inward.',
        facts: ['The Schwarzschild radius sets horizon size for non-rotating black holes.', 'Rotating black holes also have an ergosphere.', 'Time dilation becomes extreme near the horizon.'],
        observing: ['Black hole shadows and accretion ring brightness hint at horizon physics.', 'Simulations help translate telescope data into physical models.'],
        image: 'images/topics/whirlpool.webp',
      },
    ],
  },
];

