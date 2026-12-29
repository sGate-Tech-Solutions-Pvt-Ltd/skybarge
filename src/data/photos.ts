// Photos are processed by Astro at build time: resized per screen and
// served as AVIF/WebP, so they stay sharp and load fast on phones.
import ship from '../assets/photos/ship-hex.png';
import containers from '../assets/photos/containers-aerial.png';
import team from '../assets/photos/team-hands.png';
import multimodal from '../assets/photos/multimodal.jpg';
import inspection from '../assets/photos/inspection.jpg';
import plane from '../assets/photos/plane.png';
import gcaStage from '../assets/photos/gca-stage.jpg';
import gcaSpeech from '../assets/photos/gca-speech.jpg';
import gcaWall from '../assets/photos/gca-wall.jpg';
import gcaMeeting from '../assets/photos/gca-meeting.jpg';
import meet1 from '../assets/photos/meet-1.jpg';
import meet2 from '../assets/photos/meet-2.jpg';
import meet3 from '../assets/photos/meet-3.jpg';
import meet4 from '../assets/photos/meet-4.jpg';
import pixel from '../assets/photos/pixel-logistics.jpg';
import hosting from '../assets/photos/hosting.jpg';

export const photos = {
  ship, containers, team, multimodal, inspection, plane,
  gcaStage, gcaSpeech, gcaWall, gcaMeeting, meet1, meet2, meet3, meet4, pixel, hosting,
};
export type PhotoKey = keyof typeof photos;
