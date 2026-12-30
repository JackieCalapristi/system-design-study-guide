/* All the content in one place, so views can read SD.problems, SD.concepts and so on. */
import { conceptGroups, concepts } from './concepts';
import { patterns, toolbox } from './patterns';
import { problemsA } from './problems-a';
import { problemsB } from './problems-b';
import { practice, problemsC } from './problems-c';
import { apis, categories, framework, numbers, resources, tradeoffs } from './reference';
import { generalVideos, practiceVideos, videos } from './videos';

export const SD = {
  categories,
  framework,
  tradeoffs,
  numbers,
  apis,
  resources,
  conceptGroups,
  concepts,
  patterns,
  toolbox,
  problems: [...problemsA, ...problemsB, ...problemsC],
  practice,
  videos,
  practiceVideos,
  generalVideos,
};
