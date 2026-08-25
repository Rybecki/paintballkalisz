export interface PaintballGalleryImage {
  src: string;
  alt: string;
}

export interface PaintballScenario {
  id: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export const PAINTBALL_GALLERY: PaintballGalleryImage[] = [
  {
    src: '/images/services/paintball/gallery-01.jpg',
    alt: 'Gracz paintball w mundurze z markerem na planszy Capitol',
  },
  {
    src: '/images/services/paintball/gallery-02.jpg',
    alt: 'Rozgrywka paintball z zasłoną dymną na poligonie',
  },
  {
    src: '/images/services/paintball/gallery-03.jpg',
    alt: 'Gracz celujący z budynku - jatka w Capitolu',
  },
  {
    src: '/images/services/paintball/gallery-04.jpg',
    alt: 'Gracz za drzewem z markerem i butlą powietrza',
  },
  {
    src: '/images/services/paintball/gallery-05.jpg',
    alt: 'Widok z góry - gracz przy wejściu do budynku na poligonie',
  },
  {
    src: '/images/services/paintball/gallery-06.jpg',
    alt: 'Duża grupa graczy na briefingu przed grą',
  },
  {
    src: '/images/services/paintball/gallery-07.jpg',
    alt: 'Drużyna paintball w biegu przez pole',
  },
  {
    src: '/images/services/paintball/gallery-08.jpg',
    alt: 'Plansza z wieżą, oponami i beczkami - widok z góry',
  },
];

export const PAINTBALL_SCENARIOS: PaintballScenario[] = [
  {
    id: 'deathmatch',
    title: 'Deathmatch',
    description:
      'Wszyscy na wszystkich. Brak drużyn, każdy jest przeciwnikiem. Wygrywa ostatni ocalały na polu bitwy.',
  },
  {
    id: 'team-deathmatch',
    title: 'Team deathmatch',
    description: 'Klasyk, dwie drużyny i totalna rozwałka.',
  },
  {
    id: 'capture-the-flag',
    title: 'Capture the flag',
    description:
      'Gracze zostają podzieleni na dwie drużyny, a następnie umieszczeni po dwóch stronach pola. Zadaniem każdej z drużyn jest zdobycie flagi i dostarczenie jej do swojej bazy. Gra składa się z 3 rund, wygrywa drużyna, która zdobędzie flagę 2 razy.',
  },
  {
    id: 'vip-transport',
    title: 'VIP Transport',
    description:
      'Gracze zostają podzieleni na dwa zespoły, a jeden z uczestników zostaje VIP-em, którego drużyna musi bezpiecznie przetransportować z punktu 1 do 2. Po drodze czekają na nich pułapki zastawione przez przeciwników i ich wrogie oddziały. Gra kończy się w momencie, kiedy VIP dotrze bezpiecznie do punktu przeznaczenia lub też zostanie zabity.',
  },
  {
    id: 'prisoner-rescue',
    title: 'Prisoner Rescue',
    description:
      'Dwa zespoły. Drużyna A więzi zakładnika, natomiast przeciwnicy próbują go odbić. Jednocześnie odbijający muszą dostarczyć broń zakładnikowi, aby ten mógł wziąć udział w walce. Gra kończy się w momencie, kiedy zakładnik dotrze bezpiecznie do bazy drużyny B lub też wszyscy gracze z drużyny A zostaną zabici.',
  },
  {
    id: 'enemy-base',
    title: 'The enemy base',
    description:
      'Dwie drużyny, pierwsza ochrania budynek, druga stara się go przejąć.',
  },
];
