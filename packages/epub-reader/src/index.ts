/**
 * @winnegans/epub-reader
 * Zero-dependency pure TypeScript library to read, parse, and calibrate pagination for .epub archives.
 */

export { SimpleZip, ZipEntry } from './zip.js';
export { EpubArchive } from './archive.js';
export {
  SequentialSpineMapper,
  CalibratedNumberMapper,
  JoyceanPageMapper,
  UlyssesEpisodeMapper,
  NeuromancerPageMapper,
  InfernoCantoMapper,
  TitledChapterMapper,
  CountZeroChapterMapper,
  MonaLisaOverdriveChapterMapper,
  COUNT_ZERO_CHAPTER_TITLES,
  MONA_LISA_OVERDRIVE_CHAPTER_TITLES,
  normalizeChapterHeading,
  RegexPaginationMapper,
  CustomOffsetMapper,
  registerMapper,
  getMapperForWork,
  type RegexPaginationMapperOptions,
  type CustomOffsetMapperOptions,
} from './mappers.js';
export * from './types.js';

