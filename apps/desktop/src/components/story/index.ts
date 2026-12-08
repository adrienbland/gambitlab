/** Story mode (Entraînement › Histoire): public API for the app shell. */
export { StoryScreen } from "./StoryScreen";
export { recordBotLevelResult, loadProgress as loadStoryProgress, getTrainingLevel } from "./progress";
export type { StoryBotLevel, StoryGameOutcome, StoryMode } from "./progress";
