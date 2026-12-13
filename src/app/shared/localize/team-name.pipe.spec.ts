import { provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { TeamNamePipe } from "@shared/localize/team-name.pipe"
import { LanguageStore } from "@store/language-store"

describe("TeamNamePipe", () => {
  let pipe: TeamNamePipe

  beforeEach(async () => {
    localStorage.clear()
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), TeamNamePipe]
    })
    await TestBed.inject(LanguageStore).updateLanguage("es")
    pipe = TestBed.inject(TeamNamePipe)
  })

  afterEach(() => localStorage.clear())

  it("should translate only the default name of a team to the selected language", () => {
    const names = [pipe.transform("Team 2"), pipe.transform("Rain")]

    expect(names).toEqual(["Equipo 2", "Rain"])
  })

  it("should follow a change of language", async () => {
    await TestBed.inject(LanguageStore).updateLanguage("en")

    const name = pipe.transform("Team 2")

    expect(name).toBe("Team 2")
  })
})
