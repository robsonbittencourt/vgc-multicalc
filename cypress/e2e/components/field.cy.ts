import { Field } from "@page-object/field"
import { Header } from "@page-object/header"

const field = new Field()
const header = new Header()

describe("Toggle groups", () => {
  beforeEach(() => {
    header.openOneVsOne()
  })

  it("Should keep only one weather active", () => {
    field.sun()

    field.isActiveOption("sun")

    field.rain()

    field.isActiveOption("rain")
    field.isNotActiveOption("sun")
  })

  it("Should keep only one terrain active", () => {
    field.eletricTerrain()

    field.isActiveOption("eletric-terrain")

    field.grassyTerrain()

    field.isActiveOption("grassy-terrain")
    field.isNotActiveOption("eletric-terrain")
  })

  it("Should keep only one amount of spikes active on the left side", () => {
    field.threeSpikesAttacker()
    field.onlyActiveOptionIs("three-spikes-attacker")

    field.twoSpikesAttacker()
    field.onlyActiveOptionIs("two-spikes-attacker")

    field.oneSpikesAttacker()
    field.onlyActiveOptionIs("one-spikes-attacker")
  })

  it("Should keep only one amount of spikes active on the right side", () => {
    field.threeSpikesDefender()
    field.onlyActiveOptionIs("three-spikes-defender")

    field.twoSpikesDefender()
    field.onlyActiveOptionIs("two-spikes-defender")

    field.oneSpikesDefender()
    field.onlyActiveOptionIs("one-spikes-defender")
  })
})

describe("Labels of the sides", () => {
  it("Should name the sides Left and Right in One vs One", () => {
    header.openOneVsOne()

    field.sideLabelsAre(["Left", "Both", "Right"])
  })

  it("Should name your team as the attacker in Team vs Many", () => {
    header.openTeamVsMany()

    field.sideLabelsAre(["Your Team - Attacker", "Both", "Opponents - Defender"])
  })

  it("Should name the opponents as the attacker in Many vs Team", () => {
    header.openManyVsTeam()

    field.sideLabelsAre(["Opponents - Attacker", "Both", "Your Team - Defender"])
  })

  it("Should name your team as the attacker in Speed Calc", () => {
    header.openSpeedCalc()

    field.sideLabelsAre(["Your Team - Attacker", "Both", "Opponents - Defender"])
  })
})

describe("Field of each multi calc screen", () => {
  it("Should keep the Team vs Many field out of Many vs Team", () => {
    header.openTeamVsMany()
    field.criticalHitAttacker()
    field.rain()

    header.openManyVsTeam()

    field.isNotActiveOption("critical-hit-attacker")
    field.isNotActiveOption("rain")
  })

  it("Should keep the Many vs Team field out of Team vs Many", () => {
    header.openManyVsTeam()
    field.criticalHitAttacker()

    header.openTeamVsMany()

    field.isNotActiveOption("critical-hit-attacker")

    header.openManyVsTeam()

    field.isActiveOption("critical-hit-attacker")
  })
})

describe("Options behind a feature flag", () => {
  beforeEach(() => {
    header.selectChampionsMode()
    header.openOneVsOne()
  })

  it("Should not render the options of the disabled flags", () => {
    field.optionIsVisible("sun")
    const togglesBehindAFeatureFlag = ["battery-attacker", "power-spot-attacker", "battery-defender", "power-spot-defender", "tablets-of-ruin", "sword-of-ruin", "vessel-of-ruin", "beads-of-ruin", "neutralizing-gas"]

    togglesBehindAFeatureFlag.forEach(option => field.optionIsHidden(option))
  })
})

describe("Scope by screen", () => {
  it("Should not carry a toggle of One vs One to the multi calc", () => {
    header.openOneVsOne()

    field.trickRoom()

    field.isActiveOption("trick-room")

    header.openTeamVsMany()

    field.isNotActiveOption("trick-room")
  })
})
