import flexxon from '../assets/flexxon-internship.svg';
import glasgow from '../assets/glasgow-activity.svg';

export const activities = [
  {
    image: flexxon,
    alt: 'Illustration of an iPhone running a series of checks on a secure X-PHY drive.',
    caption: 'March–May 2026 · 12 weeks · Singapore',
    title: 'QA engineering internship at Flexxon',
    story: [
      'I tested the iOS version of X-PHY Connect, an app for managing secure drives. I also prepared data for Flexxon’s cybersecurity researchers.',
      'Two tests could pass on their own and fail together. One left the app on a screen the next test didn’t expect. I used Appium to set up each test independently and hardware relays to control the drive. That let the team run the tests overnight.',
      'Sharing scripts with another intern taught me to write down the steps I’d taken for granted.',
    ],
  },
  {
    image: glasgow,
    alt: 'Hackathon illustration with speech bubbles for code and conversation.',
    caption: '17 October 2024 · SIT Punggol Campus, Singapore',
    title: 'University of Glasgow Hackathon',
    story: [
      'With only a few hours to build something together, I got more comfortable sharing an idea before I had a working demo. I learnt to explain it in plain language, listen to other approaches and ask for feedback while there was still time to change direction.',
    ],
    link: { project: 'glasgow-hackathon', label: 'Explore the hackathon project' },
  },
];
