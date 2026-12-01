import { describe, expect, it } from 'vitest';
import {
  buildMapUrl,
  CATEGORY_TABS,
  formatCoordinates,
  GETAWAYS_SECTION,
  GUIDE_HEADER,
  PLACES_SECTION,
  PRACTICAL_NOTES_SECTION,
  SPORTS_SECTION,
  VISITOR_LINKS_SECTION,
} from './guideContent.ts';

describe('Verbatim content integrity', () => {
  it('matches header text character-for-character', () => {
    expect(GUIDE_HEADER.title).toBe('CHANDIGARH');
    expect(GUIDE_HEADER.subtitle).toBe('Tourism, Sports & Nearby Getaways');
    expect(GUIDE_HEADER.tagline).toBe(
      'Updated visitor guide with official information links',
    );
    expect(GUIDE_HEADER.intro).toBe(
      'A practical guide covering 10 places within Chandigarh, 10 prominent sports and facilities, and 10 destinations around Chandigarh — now including Manali, Mussoorie, Haridwar, Shimla, Parwanoo and Morni Hills.',
    );
  });

  it('includes all required sticky navigation tabs', () => {
    expect(CATEGORY_TABS.map((t) => t.label)).toEqual([
      '1. Places in Chandigarh (10)',
      '2. Prominent Sports (10)',
      '3. Nearby Getaways (10)',
      '4. Visitor Links',
      '5. Practical Notes',
    ]);
  });

  it('matches Section 1 verbatim lines character-for-character', () => {
    expect(PLACES_SECTION.heading).toBe(
      '1. Ten places to visit within Chandigarh',
    );
    expect(PLACES_SECTION.items).toHaveLength(10);

    const renderedLines = PLACES_SECTION.items.map(
      (i) => `${i.number}. ${i.title}  |  ${i.meta}\n${i.description}\n${i.linkLabel}`,
    );

    expect(renderedLines).toEqual([
      '1. Sukhna Lake  |  Sector 1\nA landmark reservoir for lakeside walks, sunrise views, boating and birdwatching. Check current activity availability before visiting.\nVisitor / information link: Open official information',
      '2. Rock Garden  |  Sector 1\nA celebrated sculpture garden created from recycled and discarded materials, with winding paths and imaginative courtyards.\nVisitor / information link: Open official information',
      '3. Zakir Hussain Rose Garden  |  Sector 16\nA large rose garden with seasonal blooms and landscaped paths; especially attractive during the flowering season.\nVisitor / information link: Open official information',
      "4. Capitol Complex  |  Sector 1\nLe Corbusier's monumental government complex, including the Open Hand landmark. Visitor access may require registration or a guided visit.\nVisitor / information link: Open official information",
      '5. Government Museum and Art Gallery  |  Sector 10\nMuseum collections include Gandharan sculpture, miniature paintings and other art and historical displays.\nVisitor / information link: Open official information',
      '6. Chandigarh Bird Park  |  Sector 1\nA landscaped bird park near Sukhna Lake; confirm visiting hours and ticket details before travelling.\nVisitor / information link: Open official information',
      '7. Leisure Valley  |  Multiple sectors\nAn extended chain of green spaces and gardens, suitable for walking, outdoor recreation and relaxed sightseeing.\nVisitor / information link: Open official information',
      '8. Le Corbusier Centre  |  Sector 19\nA museum and interpretation space exploring the planning and architectural history of Chandigarh.\nVisitor / information link: Open official information',
      '9. International Dolls Museum  |  Sector 23\nA family-friendly museum displaying dolls and traditional costumes from India and other countries.\nVisitor / information link: Open official information',
      "10. Chandigarh Architecture Museum  |  Sector 10\nExplore Chandigarh's planning, architectural development, drawings, photographs and design history.\nVisitor / information link: Open official information",
    ]);
  });

  it('matches Section 2 verbatim lines character-for-character', () => {
    expect(SPORTS_SECTION.heading).toBe(
      '2. Ten prominent sports in Chandigarh',
    );
    expect(SPORTS_SECTION.subIntro).toBe(
      'The sports below are based on facilities listed by the Chandigarh Sports Department and Chandigarh District administration.',
    );
    expect(SPORTS_SECTION.items).toHaveLength(10);

    const renderedLines = SPORTS_SECTION.items.map(
      (i) => `${i.number}. ${i.title}  |  ${i.meta}\n${i.description}\n${i.linkLabel}`,
    );

    expect(renderedLines).toEqual([
      '1. Rowing, canoeing and kayaking  |  Lake Sports Complex, Sector 1\nWater sports are distinctive activities because of Sukhna Lake.\nVisitor / information link: Open official information',
      "2. Hockey  |  Hockey Centre, Sector 18; Sector 42 complex\nA prominent sport in the city's organised sports infrastructure, with dedicated hockey facilities.\nVisitor / information link: Open official information",
      '3. Cricket  |  Cricket Stadium, Sector 16\nChandigarh has a long-established cricket ground and organised coaching/training activity.\nVisitor / information link: Open official information',
      '4. Athletics and track events  |  Sports Complexes, Sectors 7 and 46\nTrack-and-field training and competitions form part of the city’s public sports facilities.\nVisitor / information link: Open official information',
      '5. Badminton  |  Sectors 7, 42, 43 and 50 complexes\nIndoor badminton courts support recreational play, coaching and competition.\nVisitor / information link: Open official information',
      "6. Gymnastics  |  Sectors 7 and 43\nDedicated gymnastics facilities make this a notable discipline in Chandigarh's sports network.\nVisitor / information link: Open official information",
      '7. Table tennis  |  Table Tennis Hall, Sector 23; other complexes\nA recognised indoor sport with a dedicated table-tennis hall.\nVisitor / information link: Open official information',
      '8. Boxing, wrestling and judo  |  Sector 42 Sports Complex\nThe Sector 42 complex includes facilities for several combat sports and strength disciplines.\nVisitor / information link: Open official information',
      '9. Football  |  Football Centre, Sector 17; Sector 42 and 46 facilities\nFootball is supported through designated centres and multi-sport complexes.\nVisitor / information link: Open official information',
      "10. Kabaddi, Kho-Kho, handball, basketball and volleyball  |  Primarily Sector 42 and other multi-sport complexes\nThese team sports are included in the city's organised sports-facility network.\nVisitor / information link: Open official information",
    ]);

    expect(SPORTS_SECTION.footerNote).toBe(
      "Other sports available across the city's facilities include swimming, lawn tennis, skating, archery, squash, billiards, weightlifting and sailing. Confirm public access, coaching schedules and booking requirements with the Sports Department.",
    );
  });

  it('matches Section 3 verbatim lines and distance buckets character-for-character', () => {
    expect(GETAWAYS_SECTION.heading).toBe(
      '3. Ten tourist destinations around Chandigarh',
    );
    expect(GETAWAYS_SECTION.subIntro).toBe(
      'The list has been revised to include all six requested destinations. Distances are approximate road distances from central Chandigarh.',
    );
    expect(GETAWAYS_SECTION.items).toHaveLength(10);

    const renderedLines = GETAWAYS_SECTION.items.map(
      (i) => `${i.number}. ${i.title}  |  ${i.meta}\n${i.description}\n${i.linkLabel}`,
    );

    expect(renderedLines).toEqual([
      '1. Manali  |  Approx. 290–310 km\nA popular Himalayan destination known for mountain scenery, the Beas River, Solang Valley and access to high-altitude excursions. Allow a full travel day; road conditions can affect journey time.\nVisitor / information link: Open official information',
      '2. Mussoorie  |  Approx. 200–220 km\nA hill station in Uttarakhand known for Himalayan views, Mall Road, viewpoints and nearby nature walks. Journey time varies with traffic and hill-road conditions.\nVisitor / information link: Open official information',
      '3. Haridwar  |  Approx. 190–210 km\nA major pilgrimage city on the Ganga, known for Har Ki Pauri, riverfront ghats and the evening Ganga Aarti.\nVisitor / information link: Open official information',
      '4. Shimla  |  Approx. 110–120 km\nHimachal Pradesh’s capital, known for colonial-era architecture, The Ridge, Mall Road and mountain views.\nVisitor / information link: Open official information',
      '5. Parwanoo and Timber Trail  |  Approx. 30–35 km\nA foothill destination known for mountain views and the Timber Trail cable-car experience; check current operations and weather before travelling.\nVisitor / information link: Open official information',
      '6. Morni Hills  |  Approx. 45 km\nA hill destination in Haryana known for forested landscapes, viewpoints and outdoor excursions.\nVisitor / information link: Open official information',
      '7. Yadavindra Gardens (Pinjore Gardens)  |  Approx. 22 km\nA historic Mughal-style garden with terraces, water channels, pavilions and landscaped grounds.\nVisitor / information link: Open official information',
      '8. Chhatbir Zoo  |  Approx. 20 km\nA large zoological park and family day-trip destination near Zirakpur. Check safari timings and ticket rules in advance.\nVisitor / information link: Open official information',
      '9. National Cactus and Succulent Botanical Garden  |  Approx. 12 km; Panchkula\nA specialist botanical garden with an extensive collection of cacti and succulents.\nVisitor / information link: Open official information',
      '10. Tikkar Taal  |  Approx. 50 km; Morni\nA pair of scenic lakes in the Morni Hills area, popular for a peaceful nature outing.\nVisitor / information link: Open official information',
    ]);

    expect(
      GETAWAYS_SECTION.items.filter((i) => i.distanceCategory === 'under-50'),
    ).toHaveLength(6);
    expect(
      GETAWAYS_SECTION.items.filter((i) => i.distanceCategory === 'over-100'),
    ).toHaveLength(4);
  });

  it('matches Section 4 and Section 5 verbatim text character-for-character', () => {
    expect(VISITOR_LINKS_SECTION.heading).toBe(
      '4. Useful visitor links and assistance',
    );
    expect(VISITOR_LINKS_SECTION.items.map((l) => l.label)).toEqual([
      'Chandigarh Tourism – official visitor information',
      'Chandigarh Tourism – ticket dashboard',
      'Chandigarh Tourism – travel desk and visitor assistance',
      'Chandigarh Tourism – pocket-friendly attractions and entry information',
      'Panchkula District – official tourist places',
      'Incredible India – Chandigarh destination guide',
      'Chandigarh Sports Department – sports facilities',
      'Chandigarh District – Sports and Youth',
      'Himachal Pradesh Tourism – official website',
      'Uttarakhand Tourism – official website',
    ]);
    expect(VISITOR_LINKS_SECTION.helplineText).toBe(
      'Chandigarh Tourism helpline: 1800 180 2116 (confirm current availability on the official travel-desk page).',
    );
    expect(VISITOR_LINKS_SECTION.helplineHref).toBe('tel:18001802116');

    expect(PRACTICAL_NOTES_SECTION.heading).toBe('5. Practical visitor notes');
    expect(PRACTICAL_NOTES_SECTION.notes).toEqual([
      'Distances are approximate road distances from central Chandigarh and may vary by starting point, route and traffic. Manali, Mussoorie and Haridwar are longer trips; plan overnight stays where appropriate.',
      'Check attraction opening days, timings, entry fees and ticket availability on the official Chandigarh Tourism ticket dashboard before visiting.',
      'Capitol Complex access may involve registration or a guided visit; confirm the current procedure in advance.',
      'For Sukhna Lake activities, check current boating and water-sport availability, as operations can vary.',
      'For sports venues, confirm whether facilities are open to visitors, whether booking is required and whether coaching sessions affect access.',
      'For hill destinations, allow extra travel time and check weather, traffic and road conditions before departure.',
      'Carry water, sun protection and comfortable walking shoes; follow local rules and site conservation instructions.',
    ]);
    expect(PRACTICAL_NOTES_SECTION.footerDisclaimer).toBe(
      'Prepared as a visitor-planning reference. Always verify current details with the linked official source.',
    );
  });

  it('includes valid exact map coordinates and Google Maps URLs for every spot', () => {
    const allItems = [
      ...PLACES_SECTION.items,
      ...SPORTS_SECTION.items,
      ...GETAWAYS_SECTION.items,
    ];
    expect(allItems).toHaveLength(30);

    for (const item of allItems) {
      expect(item.mapLocations.length).toBeGreaterThanOrEqual(1);
      for (const loc of item.mapLocations) {
        expect(loc.label.length).toBeGreaterThan(0);
        expect(loc.lat).toBeGreaterThan(29.5);
        expect(loc.lat).toBeLessThan(33.0);
        expect(loc.lng).toBeGreaterThan(76.5);
        expect(loc.lng).toBeLessThan(78.5);
        expect(formatCoordinates(loc.lat, loc.lng)).toMatch(
          /^\d+\.\d{4}° N, \d+\.\d{4}° E$/,
        );
        expect(buildMapUrl(loc.lat, loc.lng)).toMatch(
          /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=\d+\.\d{4},\d+\.\d{4}$/,
        );
      }
    }
  });
});
