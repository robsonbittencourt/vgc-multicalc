import { currentMovesets, Moveset } from "@data/moveset-data"
import { SpeedCalcMode } from "@multicalc/speed-calc/speed-calc-mode"
import { Regulation } from "@multicalc/types"

export type SpeedFilterType = "regulation" | "opponents" | "team"

export class SpeedCalcOptions {
  _topUsage: string
  readonly filterType: SpeedFilterType
  readonly regulation: Regulation
  readonly teamId: string
  readonly showMyTeam: boolean
  readonly targetName: string
  readonly mode: SpeedCalcMode
  readonly paralyzedActive: boolean
  readonly choiceScarfActive: boolean
  readonly speedDropActive: boolean
  readonly speedModifier: number
  readonly setdex: Record<string, Moveset>

  constructor(
    options: {
      topUsage?: string
      filterType?: SpeedFilterType
      regulation?: Regulation
      teamId?: string
      showMyTeam?: boolean
      targetName?: string
      mode?: SpeedCalcMode
      speedDropActive?: boolean
      speedModifier?: number
      paralyzedActive?: boolean
      choiceScarfActive?: boolean
      setdex?: Record<string, Moveset>
    } = {}
  ) {
    this._topUsage = options.topUsage ?? "All"
    this.filterType = options.filterType ?? "regulation"
    this.regulation = options.regulation ?? "MD"
    this.teamId = options.teamId ?? ""
    this.showMyTeam = options.showMyTeam ?? false
    this.targetName = options.targetName ?? ""
    this.mode = options.mode ?? SpeedCalcMode.StatsAndMeta
    this.paralyzedActive = options.paralyzedActive ?? false
    this.choiceScarfActive = options.choiceScarfActive ?? false
    this.speedDropActive = options.speedDropActive ?? false
    this.speedModifier = options.speedModifier ?? 0
    this.setdex = options.setdex ?? currentMovesets()
  }

  get topUsage(): number {
    if (this._topUsage == "All") {
      return Object.keys(this.setdex).length
    }

    return +this._topUsage
  }
}
