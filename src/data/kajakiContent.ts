import { KayakRoute } from '../types';
export const KAYAK_ROUTES: KayakRoute[] = [
  {
    id: 'zielona',
    title: 'Trasa zielona',
    accent: 'green',
    difficultyLabel: '⭐☆☆☆☆',
    duration: '1 - 1,5 godziny',
    idealFor: [
      'rodzin z małymi dziećmi',
      'osób początkujących',
      'pierwszego kontaktu z kajakiem',
    ],
    onRoute: [],
    body: [
      'Spokojny odcinek pozwalający poznać podstawy kajakarstwa i przekonać się, jak wygląda spływ kajakowy.',
      'Idealna dla rodzin z dziećmi oraz osób, które chcą spróbować kajaków po raz pierwszy.',
    ],
    imageSrc: '/images/services/kajaki/trasa-zielona.jpg',
    imageAlt: 'Trasa zielona - spokojny spływ kajakowy Prosną, idealny dla rodzin',
  },
  {
    id: 'niebieska',
    title: 'Trasa niebieska',
    accent: 'blue',
    difficultyLabel: '⭐⭐⭐☆☆',
    duration: '2,5 - 3,5 godziny',
    lead: 'Dla osób, które chcą spędzić więcej czasu na wodzie i poczuć prawdziwy klimat Prosny.',
    onRoute: [
      'naturalne przeszkody',
      'przepływanie pod powalonymi drzewami',
      'liczne zakręty i zmienny charakter rzeki',
      'brak konieczności przenoszenia kajaków',
    ],
    body: [
      'Trasa odpowiednia również dla początkujących, jednak ze względu na czas spędzony na wodzie oraz występujące naturalne przeszkody zalecana jest osobom, które miały już okazję pływać kajakiem. Dla najmłodszych dzieci może być zbyt długa.',
    ],
    imageSrc: '/images/services/kajaki/trasa-niebieska.jpg',
    imageAlt: 'Trasa niebieska - spływ kajakowy Prosną wśród zieleni',
  },
  {
    id: 'czerwona',
    title: 'Trasa czerwona',
    accent: 'red',
    difficultyLabel: '⭐⭐⭐☆☆',
    duration: '3,5 - 5+ godzin',
    lead: 'Nasza rekomendowana i najczęściej wybierana trasa. Połączenie relaksu, przygody i aktywnego wypoczynku na Prośnie.',
    onRoute: [
      'naturalne przeszkody',
      'odcinki z powalonymi drzewami',
      'liczne zakręty',
      'brak konieczności przenoszenia kajaków',
    ],
    body: [
      'To najlepszy wybór dla osób, które chcą naprawdę poczuć klimat rzeki i spędzić na wodzie większą część dnia. Mimo dłuższego czasu spływu trasa nie wymaga specjalistycznych umiejętności i jest dostępna dla większości uczestników.',
    ],
    imageSrc: '/images/services/kajaki/trasa-czerwona.jpg',
    imageAlt: 'Trasa czerwona - spływ kajakowy Prosną wśród zieleni',
  },
];
