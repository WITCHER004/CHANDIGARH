// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App.tsx';

afterEach(() => {
  cleanup();
});

const ALL_VERBATIM_STRINGS = [
  'CHANDIGARH',
  'Tourism, Sports & Nearby Getaways',
  'Updated visitor guide with official information links',
  'A practical guide covering 10 places within Chandigarh, 10 prominent sports and facilities, and 10 destinations around Chandigarh — now including Manali, Mussoorie, Haridwar, Shimla, Parwanoo and Morni Hills.',
  '1. Ten places to visit within Chandigarh',
  'Sukhna Lake',
  'Sector 1',
  'A landmark reservoir for lakeside walks, sunrise views, boating and birdwatching. Check current activity availability before visiting.',
  'Rock Garden',
  'A celebrated sculpture garden created from recycled and discarded materials, with winding paths and imaginative courtyards.',
  'Zakir Hussain Rose Garden',
  'Sector 16',
  'A large rose garden with seasonal blooms and landscaped paths; especially attractive during the flowering season.',
  'Capitol Complex',
  "Le Corbusier's monumental government complex, including the Open Hand landmark. Visitor access may require registration or a guided visit.",
  'Government Museum and Art Gallery',
  'Sector 10',
  'Museum collections include Gandharan sculpture, miniature paintings and other art and historical displays.',
  'Chandigarh Bird Park',
  'A landscaped bird park near Sukhna Lake; confirm visiting hours and ticket details before travelling.',
  'Leisure Valley',
  'Multiple sectors',
  'An extended chain of green spaces and gardens, suitable for walking, outdoor recreation and relaxed sightseeing.',
  'Le Corbusier Centre',
  'Sector 19',
  'A museum and interpretation space exploring the planning and architectural history of Chandigarh.',
  'International Dolls Museum',
  'Sector 23',
  'A family-friendly museum displaying dolls and traditional costumes from India and other countries.',
  'Chandigarh Architecture Museum',
  "Explore Chandigarh's planning, architectural development, drawings, photographs and design history.",
  '2. Ten prominent sports in Chandigarh',
  'The sports below are based on facilities listed by the Chandigarh Sports Department and Chandigarh District administration.',
  'Rowing, canoeing and kayaking',
  'Lake Sports Complex, Sector 1',
  'Water sports are distinctive activities because of Sukhna Lake.',
  'Hockey',
  'Hockey Centre, Sector 18; Sector 42 complex',
  "A prominent sport in the city's organised sports infrastructure, with dedicated hockey facilities.",
  'Cricket',
  'Cricket Stadium, Sector 16',
  'Chandigarh has a long-established cricket ground and organised coaching/training activity.',
  'Athletics and track events',
  'Sports Complexes, Sectors 7 and 46',
  'Track-and-field training and competitions form part of the city’s public sports facilities.',
  'Badminton',
  'Sectors 7, 42, 43 and 50 complexes',
  'Indoor badminton courts support recreational play, coaching and competition.',
  'Gymnastics',
  'Sectors 7 and 43',
  "Dedicated gymnastics facilities make this a notable discipline in Chandigarh's sports network.",
  'Table tennis',
  'Table Tennis Hall, Sector 23; other complexes',
  'A recognised indoor sport with a dedicated table-tennis hall.',
  'Boxing, wrestling and judo',
  'Sector 42 Sports Complex',
  'The Sector 42 complex includes facilities for several combat sports and strength disciplines.',
  'Football',
  'Football Centre, Sector 17; Sector 42 and 46 facilities',
  'Football is supported through designated centres and multi-sport complexes.',
  'Kabaddi, Kho-Kho, handball, basketball and volleyball',
  'Primarily Sector 42 and other multi-sport complexes',
  "These team sports are included in the city's organised sports-facility network.",
  "Other sports available across the city's facilities include swimming, lawn tennis, skating, archery, squash, billiards, weightlifting and sailing. Confirm public access, coaching schedules and booking requirements with the Sports Department.",
  '3. Ten tourist destinations around Chandigarh',
  'The list has been revised to include all six requested destinations. Distances are approximate road distances from central Chandigarh.',
  'Manali',
  'Approx. 290–310 km',
  'A popular Himalayan destination known for mountain scenery, the Beas River, Solang Valley and access to high-altitude excursions. Allow a full travel day; road conditions can affect journey time.',
  'Mussoorie',
  'Approx. 200–220 km',
  'A hill station in Uttarakhand known for Himalayan views, Mall Road, viewpoints and nearby nature walks. Journey time varies with traffic and hill-road conditions.',
  'Haridwar',
  'Approx. 190–210 km',
  'A major pilgrimage city on the Ganga, known for Har Ki Pauri, riverfront ghats and the evening Ganga Aarti.',
  'Shimla',
  'Approx. 110–120 km',
  'Himachal Pradesh’s capital, known for colonial-era architecture, The Ridge, Mall Road and mountain views.',
  'Parwanoo and Timber Trail',
  'Approx. 30–35 km',
  'A foothill destination known for mountain views and the Timber Trail cable-car experience; check current operations and weather before travelling.',
  'Morni Hills',
  'Approx. 45 km',
  'A hill destination in Haryana known for forested landscapes, viewpoints and outdoor excursions.',
  'Yadavindra Gardens (Pinjore Gardens)',
  'Approx. 22 km',
  'A historic Mughal-style garden with terraces, water channels, pavilions and landscaped grounds.',
  'Chhatbir Zoo',
  'Approx. 20 km',
  'A large zoological park and family day-trip destination near Zirakpur. Check safari timings and ticket rules in advance.',
  'National Cactus and Succulent Botanical Garden',
  'Approx. 12 km; Panchkula',
  'A specialist botanical garden with an extensive collection of cacti and succulents.',
  'Tikkar Taal',
  'Approx. 50 km; Morni',
  'A pair of scenic lakes in the Morni Hills area, popular for a peaceful nature outing.',
  '4. Useful visitor links and assistance',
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
  'Chandigarh Tourism helpline: 1800 180 2116 (confirm current availability on the official travel-desk page).',
  '5. Practical visitor notes',
  'Distances are approximate road distances from central Chandigarh and may vary by starting point, route and traffic. Manali, Mussoorie and Haridwar are longer trips; plan overnight stays where appropriate.',
  'Check attraction opening days, timings, entry fees and ticket availability on the official Chandigarh Tourism ticket dashboard before visiting.',
  'Capitol Complex access may involve registration or a guided visit; confirm the current procedure in advance.',
  'For Sukhna Lake activities, check current boating and water-sport availability, as operations can vary.',
  'For sports venues, confirm whether facilities are open to visitors, whether booking is required and whether coaching sessions affect access.',
  'For hill destinations, allow extra travel time and check weather, traffic and road conditions before departure.',
  'Carry water, sun protection and comfortable walking shoes; follow local rules and site conservation instructions.',
  'Prepared as a visitor-planning reference. Always verify current details with the linked official source.',
];

describe('Chandigarh Visitor Guide DOM and interactions', () => {
  it('renders every verbatim string from the specification without truncation or alteration', () => {
    const { container } = render(<App />);
    const fullText = container.textContent ?? '';

    for (const fragment of ALL_VERBATIM_STRINGS) {
      expect(fullText).toContain(fragment);
    }

    const officialButtons = screen.getAllByRole('link', {
      name: 'Visitor / information link: Open official information',
    });
    expect(officialButtons).toHaveLength(30);
    for (const anchor of officialButtons) {
      expect(anchor).toHaveAttribute('href', 'https://chandigarhtourism.gov.in');
      expect(anchor).toHaveAttribute('target', '_blank');
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const helplineLink = screen.getByRole('link', {
      name: /Chandigarh Tourism helpline: 1800 180 2116/,
    });
    expect(helplineLink).toHaveAttribute('href', 'tel:18001802116');

    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(30);
    for (const article of articles) {
      const mapLinks = within(article)
        .getAllByRole('link')
        .filter((link) =>
          (link.getAttribute('href') ?? '').startsWith(
            'https://www.google.com/maps/search/?api=1&query=',
          ),
        );
      expect(mapLinks.length).toBeGreaterThanOrEqual(1);
      for (const mapLink of mapLinks) {
        expect(mapLink).toHaveAttribute('target', '_blank');
        expect(mapLink).toHaveAttribute('rel', 'noopener noreferrer');
      }
    }
  });

  it('filters cards in real time via search input and distance filter pills', () => {
    render(<App />);

    const searchInput = screen.getByPlaceholderText(
      'Filter by place, sector, sport, or distance...',
    );

    fireEvent.change(searchInput, { target: { value: 'Manali' } });
    expect(screen.getByText('1 entry matched')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Manali' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Sukhna Lake' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear search filter' }));
    expect(screen.getByRole('heading', { name: 'Sukhna Lake' })).toBeInTheDocument();

    const getawaysRegion = screen.getByRole('region', {
      name: '3. Ten tourist destinations around Chandigarh',
    });
    expect(within(getawaysRegion).getAllByRole('article')).toHaveLength(10);

    fireEvent.click(
      within(getawaysRegion).getByRole('button', {
        name: 'Under 50 km (Day Trips)',
      }),
    );
    expect(within(getawaysRegion).getAllByRole('article')).toHaveLength(6);

    fireEvent.click(
      within(getawaysRegion).getByRole('button', {
        name: '100+ km (Hill & Pilgrimage Trips)',
      }),
    );
    expect(within(getawaysRegion).getAllByRole('article')).toHaveLength(4);

    fireEvent.click(
      within(getawaysRegion).getByRole('button', { name: 'All (10)' }),
    );
    expect(within(getawaysRegion).getAllByRole('article')).toHaveLength(10);
  });
});
