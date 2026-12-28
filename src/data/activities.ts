import teamPhoto from '../assets/flexxon-team.png';
import glasgow from '../assets/glasgow-activity.svg';

export const flexxonInternship = {
  image: teamPhoto,
  alt: 'Five members of the team standing together in front of the Flexxon sign in Singapore.',
  title: 'QA engineering internship at Flexxon',
  date: 'March–May',
  year: '2026',
  caption: 'Singapore · 12 weeks',
  overview: 'I joined Flexxon’s R&D team to test X-PHY Connect, an app for managing secure drives. My main challenge was getting a full set of iPhone tests to run overnight without someone there to reset the phone or the drive.',
};

type Activity = {
  image: ImageMetadata;
  alt: string;
  category: string;
  date: string;
  year: string;
  caption: string;
  thumbnail: string;
  organization: string;
  role: string;
  title: string;
  introduction: string;
  story: string[];
  page?: string;
  link?: { project: string; label: string };
};

export const activities: Activity[] = [
  {
    ...flexxonInternship,
    category: 'Internship',
    thumbnail: 'Flexxon',
    organization: 'Flexxon / X-PHY',
    role: 'QA engineering intern · 12 weeks',
    introduction: 'Two iOS tests for X-PHY Connect passed on their own but failed together. I traced the problem to the screen the first test left open.',
    page: 'experience/flexxon/',
    story: [flexxonInternship.overview],
  },
  {
    image: glasgow,
    alt: 'Hackathon illustration with speech bubbles for code and conversation.',
    category: 'Competition',
    date: '17 October',
    year: '2024',
    caption: 'SIT Punggol Campus, Singapore',
    thumbnail: 'Glasgow Hackathon',
    organization: 'University of Glasgow',
    role: 'Hackathon participant · SIT Punggol',
    title: 'University of Glasgow Hackathon',
    introduction: 'With only hours to build a demo, I learnt to ask my teammates for feedback while we still had time to change course.',
    story: [
      'With only a few hours to build something together, I got more comfortable sharing an idea before I had a working demo. I learnt to explain it in plain language, listen to other approaches and ask for feedback while there was still time to change direction.',
    ],
    link: { project: 'glasgow-hackathon', label: 'Explore the hackathon project' },
  },
];
