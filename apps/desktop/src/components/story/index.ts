/** Story mode (Entraînement › Histoire): public API for the app shell. */
export { StoryScreen } from "./StoryScreen";
export { MODE_LABEL } from "./chapter1";
export { recordBotLevelResult, loadProgress as loadStoryProgress, getTrainingLevel } from "./progress";
export type { StoryBotLevel, StoryGameOutcome, StoryMode } from "./progress";
