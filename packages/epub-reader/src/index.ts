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
  WORK_UNIT_TITLES,
  SequentialUnitMapper,
  NumberedUnitMapper,
  parseSpelledChapter,
  duneMapper,
  infiniteJestMapper,
  houseOfLeavesMapper,
  paleFireMapper,
  gravitysRainbowMapper,
  canticleMapper,
  odysseyMapper,
  mobyDickMapper,
  wasteLandMapper,
  iliadMapper,
  aeneidMapper,
  donQuixoteMapper,
  tristramShandyMapper,
  ChapterGroupMapper,
  parseChapterGroups,
  TRISTRAM_SHANDY_GROUPS,
  duneSequelMapper,
  sequentialWorkMapper,
  type ChapterGroupSpec,
  type SequentialUnitMapperOptions,
  type NumberedUnitMapperOptions,
  RegexPaginationMapper,
  CustomOffsetMapper,
  registerMapper,
  getMapperForWork,
  type RegexPaginationMapperOptions,
  type CustomOffsetMapperOptions,
} from './mappers.js';
export * from './types.js';

