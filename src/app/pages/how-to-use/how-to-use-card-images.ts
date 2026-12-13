import { HowToUseImage } from "@pages/how-to-use/how-to-use-figure/how-to-use-figure.component"

export type HowToUseCard = "oneVsOne" | "teamVsMany" | "manyVsTeam" | "importData" | "exportData" | "spOptimizer" | "speedCalc" | "probabilityCalc" | "typeCalc" | "teams"

export type HowToUseCardImages = Record<HowToUseCard, HowToUseImage>
