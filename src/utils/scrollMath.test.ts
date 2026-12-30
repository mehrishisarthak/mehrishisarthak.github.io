import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  lerp,
  computeStickyProgress,
  computeBeatState,
  getActiveHeroBeat,
  progressToVideoTime,
  filterProjects,
  extractYouTubeId,
  buildYouTubeEmbedUrl,
} from './scrollMath';
import { PROJECTS } from '../data/portfolio';

test('clamp restricts numbers to bounds', () => {
  assert.equal(clamp(-0.5, 0, 1), 0);
  assert.equal(clamp(0.42, 0, 1), 0.42);
  assert.equal(clamp(1.75, 0, 1), 1);
});

test('lerp moves proportionally toward target', () => {
  assert.equal(lerp(0, 10, 0.25), 2.5);
  assert.equal(lerp(5, 5, 0.5), 5);
  assert.equal(lerp(0, 10, 2), 10);
});

test('computeStickyProgress maps scroll depth accurately', () => {
  assert.equal(computeStickyProgress(0, 0, 2880, 900), 0);
  assert.equal(computeStickyProgress(990, 0, 2880, 900), 0.5);
  assert.equal(computeStickyProgress(1980, 0, 2880, 900), 1);
  assert.equal(computeStickyProgress(5000, 0, 2880, 900), 1);
  assert.equal(computeStickyProgress(-100, 0, 2880, 900), 0);
});

test('hero beat choreography matches requested ranges', () => {
  const b1Start = computeBeatState(0, 0, 0.3, { fadeOut: 0.08 });
  assert.equal(b1Start.opacity, 1);
  const b1End = computeBeatState(0.32, 0, 0.3, { fadeOut: 0.08 });
  assert.equal(b1End.opacity, 0);

  const b2Hidden = computeBeatState(0.2, 0.35, 0.68);
  assert.equal(b2Hidden.opacity, 0);
  const b2Mid = computeBeatState(0.52, 0.35, 0.68);
  assert.equal(b2Mid.opacity, 1);

  const b3End = computeBeatState(1.0, 0.75, 1.0, { holdAtEnd: true });
  assert.equal(b3End.opacity, 1);
  assert.equal(b3End.translateY, 0);
});

test('getActiveHeroBeat identifies current stage', () => {
  assert.equal(getActiveHeroBeat(0.1), 0);
  assert.equal(getActiveHeroBeat(0.5), 1);
  assert.equal(getActiveHeroBeat(0.9), 2);
});

test('progressToVideoTime keeps safe margin from EOF', () => {
  assert.equal(progressToVideoTime(0, 3.04), 0);
  assert.equal(progressToVideoTime(1, 3.04), 3.0);
  assert.equal(progressToVideoTime(0.5, 0), 0);
});

test('filterProjects returns exact domain subsets without QYX Browser', () => {
  assert.equal(filterProjects(PROJECTS, 'ALL').length, 7);
  assert.equal(filterProjects(PROJECTS, 'CORE_SYSTEMS').length, 4);
  assert.equal(filterProjects(PROJECTS, 'VENTURES_OPS').length, 2);
  assert.equal(filterProjects(PROJECTS, 'CINEMA_STAGE').length, 1);
  assert.equal(PROJECTS.some((p) => p.title.toLowerCase().includes('qyx')), false);
  assert.equal(PROJECTS.some((p) => p.id === 'stm32-bluepill-pcb'), true);
});

test('YouTube URL helpers extract IDs and build embed links', () => {
  assert.equal(extractYouTubeId('https://youtu.be/6VW-QhhPtd0?si=UgLbcPFcnZYutR8Y'), '6VW-QhhPtd0');
  assert.equal(extractYouTubeId('https://youtu.be/8yhSeWGWVDg?si=OWAlNlGPczn54If_'), '8yhSeWGWVDg');
  assert.equal(extractYouTubeId('https://youtu.be/y5rJBkaOUwY?si=4das4lCyHTnS_hsF'), 'y5rJBkaOUwY');
  assert.equal(extractYouTubeId('not-a-url'), null);
  assert.equal(
    buildYouTubeEmbedUrl('https://youtu.be/6VW-QhhPtd0?si=UgLbcPFcnZYutR8Y'),
    'https://www.youtube-nocookie.com/embed/6VW-QhhPtd0?autoplay=1&rel=0&modestbranding=1'
  );
});
