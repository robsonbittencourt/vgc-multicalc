import { calculate, calculateMulti, Field, Move, Pokemon } from "@calc"

const field = () => new Field({ gameType: "Doubles" })

describe("Charge moves — Parental Bond", () => {
  const kangaskhan = () => new Pokemon("Kangaskhan-Mega", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Parental Bond" })
  const gardevoir = () => new Pokemon("Gardevoir", { nature: "Hardy", sps: { hp: 32 }, ability: "Synchronize" } as never)

  it.each([
    ["Bounce", [67, 67, 68, 69, 70, 71, 71, 72, 73, 74, 75, 75, 76, 77, 78, 79]],
    ["Dig", [63, 64, 65, 66, 66, 67, 68, 69, 69, 70, 71, 72, 72, 73, 74, 75]],
    ["Dive", [63, 64, 65, 66, 66, 67, 68, 69, 69, 70, 71, 72, 72, 73, 74, 75]],
    ["Electro Shot", [62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73]],
    ["Fly", [71, 72, 73, 73, 74, 75, 76, 77, 78, 78, 79, 80, 81, 82, 83, 84]],
    ["Freeze Shock", [110, 111, 113, 114, 115, 117, 118, 119, 120, 122, 123, 124, 126, 127, 128, 130]],
    ["Ice Burn", [45, 45, 46, 46, 47, 47, 48, 48, 49, 49, 50, 50, 51, 51, 52, 53]],
    ["Meteor Beam", [56, 57, 58, 58, 59, 60, 60, 61, 62, 62, 63, 64, 64, 65, 66, 67]],
    ["Phantom Force", [142, 144, 146, 146, 148, 150, 152, 154, 156, 156, 158, 160, 162, 164, 166, 168]],
    ["Razor Wind", [28, 28, 30, 30, 30, 30, 30, 31, 31, 31, 31, 33, 33, 33, 33, 34]],
    ["Shadow Force", [188, 190, 192, 194, 196, 198, 202, 204, 206, 208, 210, 212, 214, 216, 218, 222]],
    ["Skull Bash", [153, 156, 157, 159, 160, 162, 165, 166, 168, 169, 171, 174, 175, 177, 178, 181]],
    ["Sky Attack", [110, 111, 113, 114, 115, 117, 118, 119, 120, 122, 123, 124, 126, 127, 128, 130]],
    ["Sky Drop", [47, 48, 48, 49, 49, 50, 50, 51, 52, 52, 53, 53, 54, 54, 55, 56]],
    ["Solar Beam", [38, 38, 39, 39, 40, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45]],
    ["Solar Blade", [98, 99, 100, 102, 103, 104, 105, 106, 107, 109, 110, 111, 112, 113, 114, 116]]
  ] as [string, number[]][])("hits only once with %s", (name, rolls) => {
    const move = new Move(name as never)

    const result = calculate(kangaskhan(), gardevoir(), move, field())

    expect(result.damage).toEqual(rolls)
    expect(result.description()).not.toContain("Parental Bond")
  })
})

describe("Charge moves — Metronome", () => {
  const kangaskhan = () => new Pokemon("Kangaskhan", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Scrappy", item: "Metronome" } as never)
  const gardevoir = () => new Pokemon("Gardevoir", { nature: "Hardy", sps: { hp: 32 }, ability: "Synchronize" } as never)

  it.each([
    [
      "Bounce",
      undefined,
      [
        [67, 67, 68, 70, 70, 71, 72, 72, 73, 74, 74, 76, 77, 77, 78, 79],
        [78, 78, 80, 81, 81, 83, 84, 84, 85, 87, 87, 88, 90, 90, 91, 92],
        [90, 90, 91, 93, 93, 94, 96, 96, 98, 99, 99, 101, 102, 102, 104, 106]
      ]
    ],
    [
      "Dig",
      undefined,
      [
        [62, 64, 64, 65, 66, 66, 67, 68, 68, 70, 70, 71, 72, 72, 73, 74],
        [73, 74, 74, 76, 77, 77, 78, 80, 80, 81, 81, 83, 84, 84, 85, 87],
        [83, 85, 85, 86, 88, 88, 90, 91, 91, 93, 93, 94, 96, 96, 98, 99]
      ]
    ],
    [
      "Dive",
      undefined,
      [
        [62, 64, 64, 65, 66, 66, 67, 68, 68, 70, 70, 71, 72, 72, 73, 74],
        [73, 74, 74, 76, 77, 77, 78, 80, 80, 81, 81, 83, 84, 84, 85, 87],
        [83, 85, 85, 86, 88, 88, 90, 91, 91, 93, 93, 94, 96, 96, 98, 99]
      ]
    ],
    [
      "Fly",
      undefined,
      [
        [71, 72, 72, 73, 74, 76, 76, 77, 78, 78, 79, 80, 80, 82, 83, 84],
        [83, 84, 84, 85, 87, 88, 88, 90, 91, 91, 92, 94, 94, 95, 97, 98],
        [94, 96, 96, 98, 99, 101, 101, 102, 104, 104, 106, 107, 107, 109, 110, 112]
      ]
    ],
    [
      "Freeze Shock",
      undefined,
      [
        [109, 110, 112, 114, 115, 116, 118, 119, 120, 121, 122, 124, 125, 126, 127, 130],
        [127, 129, 130, 133, 134, 136, 137, 139, 140, 141, 143, 144, 146, 147, 148, 151],
        [146, 147, 149, 152, 154, 155, 157, 158, 160, 162, 163, 165, 166, 168, 170, 173]
      ]
    ],
    [
      "Ice Burn",
      undefined,
      [
        [43, 43, 44, 44, 46, 46, 47, 47, 47, 48, 48, 49, 49, 50, 50, 52],
        [50, 50, 52, 52, 53, 53, 55, 55, 55, 56, 56, 57, 57, 59, 59, 60],
        [58, 58, 59, 59, 61, 61, 62, 62, 62, 64, 64, 66, 66, 67, 67, 69]
      ]
    ],
    [
      "Phantom Force",
      undefined,
      [
        [142, 144, 144, 146, 149, 151, 151, 154, 156, 156, 158, 161, 161, 163, 166, 168],
        [165, 168, 168, 171, 174, 176, 176, 179, 182, 182, 185, 188, 188, 190, 193, 196],
        [189, 192, 192, 195, 198, 202, 202, 205, 208, 208, 211, 214, 214, 218, 221, 224]
      ]
    ],
    [
      "Razor Wind",
      undefined,
      [
        [29, 29, 29, 29, 29, 30, 30, 30, 30, 30, 32, 32, 32, 32, 32, 34],
        [34, 34, 34, 34, 34, 35, 35, 35, 35, 35, 38, 38, 38, 38, 38, 39],
        [38, 38, 38, 38, 38, 40, 40, 40, 40, 40, 43, 43, 43, 43, 43, 45]
      ]
    ],
    [
      "Shadow Force",
      undefined,
      [
        [190, 190, 192, 194, 197, 199, 202, 204, 206, 209, 211, 214, 216, 218, 221, 223],
        [221, 221, 224, 227, 230, 232, 235, 238, 241, 244, 246, 249, 252, 255, 258, 260],
        [253, 253, 256, 259, 262, 266, 269, 272, 275, 278, 282, 285, 288, 291, 294, 298]
      ]
    ],
    [
      "Skull Bash",
      undefined,
      [
        [152, 155, 156, 158, 160, 162, 163, 166, 167, 169, 170, 173, 174, 176, 178, 180],
        [178, 181, 182, 185, 186, 189, 190, 193, 195, 197, 199, 202, 203, 206, 207, 210],
        [203, 206, 208, 211, 213, 216, 218, 221, 222, 226, 227, 230, 232, 235, 237, 240]
      ]
    ],
    [
      "Sky Attack",
      undefined,
      [
        [109, 110, 112, 114, 115, 116, 118, 119, 120, 121, 122, 124, 125, 126, 127, 130],
        [127, 129, 130, 133, 134, 136, 137, 139, 140, 141, 143, 144, 146, 147, 148, 151],
        [146, 147, 149, 152, 154, 155, 157, 158, 160, 162, 163, 165, 166, 168, 170, 173]
      ]
    ],
    [
      "Sky Drop",
      undefined,
      [
        [47, 48, 48, 49, 49, 50, 50, 52, 52, 53, 53, 54, 54, 55, 55, 56],
        [62, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 74, 74, 75],
        [78, 80, 80, 82, 82, 84, 84, 86, 86, 88, 88, 90, 90, 92, 92, 94]
      ]
    ],
    [
      "Solar Beam",
      undefined,
      [
        [37, 37, 38, 38, 38, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 44],
        [43, 43, 45, 45, 45, 46, 46, 48, 48, 48, 49, 49, 49, 50, 50, 52],
        [50, 50, 51, 51, 51, 53, 53, 54, 54, 54, 56, 56, 56, 58, 58, 59]
      ]
    ],
    [
      "Solar Blade",
      undefined,
      [
        [98, 100, 101, 102, 103, 104, 106, 107, 108, 109, 110, 112, 113, 114, 115, 116],
        [115, 116, 118, 119, 120, 122, 123, 125, 126, 127, 129, 130, 132, 133, 134, 136],
        [131, 133, 134, 136, 138, 139, 141, 142, 144, 146, 147, 149, 150, 152, 154, 155]
      ]
    ],
    [
      "Solar Beam",
      "Sun",
      [
        [31, 31, 32, 32, 32, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37],
        [37, 37, 38, 38, 38, 40, 40, 41, 41, 41, 42, 42, 42, 43, 43, 44],
        [43, 43, 45, 45, 45, 46, 46, 48, 48, 48, 49, 49, 49, 50, 50, 52]
      ]
    ],
    [
      "Solar Blade",
      "Sun",
      [
        [82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97],
        [98, 100, 101, 102, 103, 104, 106, 107, 108, 109, 110, 112, 113, 114, 115, 116],
        [115, 116, 118, 119, 120, 122, 123, 125, 126, 127, 129, 130, 132, 133, 134, 136]
      ]
    ]
  ] as [string, string | undefined, number[][]][])("counts the charge turn of %s (weather: %s) in every use", (name, weather, rolls) => {
    const move = new Move(name as never, { timesUsed: 3 })

    const result = calculate(kangaskhan(), gardevoir(), move, new Field({ gameType: "Doubles", weather } as never))

    expect(result.damage).toEqual(rolls)
  })

  it("counts both turns of every earlier use of Sky Drop", () => {
    const move = new Move("Sky Drop", { timesUsedWithMetronome: 2 })

    const result = calculate(kangaskhan(), gardevoir(), move, field())

    expect(result.damage).toEqual([78, 80, 80, 82, 82, 84, 84, 86, 86, 88, 88, 90, 90, 92, 92, 94])
  })

  it("counts the charge turn of a move used again after earlier uses", () => {
    const move = new Move("Freeze Shock", { timesUsedWithMetronome: 2 })

    const result = calculate(kangaskhan(), gardevoir(), move, field())

    expect(result.damage).toEqual([146, 147, 149, 152, 154, 155, 157, 158, 160, 162, 163, 165, 166, 168, 170, 173])
  })
})

describe("Charge moves — Sp. Atk raise of the charge turn", () => {
  const archaludon = (ability: string, item?: string) => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability, item } as never)
  const blissey = () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never)

  it.each([
    ["Electro Shot", [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145]],
    ["Meteor Beam", [113, 115, 116, 117, 119, 120, 121, 123, 124, 125, 127, 128, 129, 131, 132, 134]]
  ] as [string, number[]][])("doubles the raise of %s with Simple", (name, rolls) => {
    const move = new Move(name as never)

    const result = calculate(archaludon("Simple"), blissey(), move, field())

    expect(result.damage).toEqual(rolls)
    expect(result.description()).toContain("+2 32+ SpA Archaludon")
  })
})

describe("Charge moves — White Herb on the charge turn", () => {
  const archaludon = (ability: string, spa = 0) => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability, item: "White Herb", boosts: { spa } } as never)
  const blissey = () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never)

  it.each([
    ["Electro Shot", [62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73]],
    ["Meteor Beam", [57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68]]
  ] as [string, number[]][])("restores the lowered Sp. Atk of %s with Contrary before the hit", (name, rolls) => {
    const move = new Move(name as never)

    const result = calculate(archaludon("Contrary"), blissey(), move, field())

    expect(result.damage).toEqual(rolls)
    expect(result.description()).toContain("White Herb")
  })

  it("keeps the lowered Sp. Atk of Electro Shot with Contrary in the rain, where it does not charge", () => {
    const move = new Move("Electro Shot")

    const result = calculate(archaludon("Contrary"), blissey(), move, new Field({ gameType: "Doubles", weather: "Rain" }))

    expect(result.damage).toEqual([41, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49])
    expect(result.description()).not.toContain("White Herb")
  })

  it("restores a Sp. Atk still lowered after the raise of Electro Shot", () => {
    const move = new Move("Electro Shot")

    const result = calculate(archaludon("Stalwart", -2), blissey(), move, field())

    expect(result.damage).toEqual([62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73])
  })

  it("restores a lowered Sp. Atk on the charge turn of Solar Beam", () => {
    const move = new Move("Solar Beam")

    const result = calculate(archaludon("Stalwart", -1), blissey(), move, field())

    expect(result.damage).toEqual([57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68])
  })

  it("keeps a lowered Sp. Atk for Solar Beam in the sun, where it does not charge", () => {
    const move = new Move("Solar Beam")

    const result = calculate(archaludon("Stalwart", -1), blissey(), move, new Field({ gameType: "Doubles", weather: "Sun" }))

    expect(result.damage).toEqual([38, 38, 39, 39, 40, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45])
  })

  it("restores a lowered Sp. Atk only once over the uses of Solar Beam", () => {
    const move = new Move("Solar Beam", { timesUsed: 3 })

    const result = calculate(archaludon("Stalwart", -1), blissey(), move, field())

    expect(result.damage).toEqual([
      [57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68],
      [57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68],
      [57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68]
    ])
  })
})

describe("Charge moves — Sp. Atk raise over the uses", () => {
  it.each([
    [
      "Electro Shot twice",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      2,
      undefined,
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145]
      ]
    ],
    [
      "Electro Shot",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [153, 154, 156, 158, 160, 162, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180]
      ]
    ],
    [
      "Electro Shot in the rain",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      "Rain",
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [153, 154, 156, 158, 160, 162, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180]
      ]
    ],
    [
      "Electro Shot in the rain with Utility Umbrella",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", item: "Utility Umbrella" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      "Rain",
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [153, 154, 156, 158, 160, 162, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180]
      ]
    ],
    [
      "Electro Shot with Power Herb",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", item: "Power Herb" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [153, 154, 156, 158, 160, 162, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180]
      ]
    ],
    [
      "Electro Shot with Sheer Force",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Sheer Force" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [119, 121, 122, 124, 125, 126, 128, 129, 131, 132, 133, 135, 136, 138, 139, 141],
        [159, 161, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180, 182, 184, 186, 188],
        [198, 201, 203, 205, 208, 210, 212, 215, 217, 219, 222, 224, 226, 229, 231, 234]
      ]
    ],
    [
      "Electro Shot with Contrary",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [41, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49],
        [31, 31, 32, 32, 32, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37],
        [25, 25, 26, 26, 26, 27, 27, 27, 27, 28, 28, 28, 29, 29, 29, 30]
      ]
    ],
    [
      "Electro Shot with Simple",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Simple" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [183, 185, 187, 190, 192, 194, 196, 198, 200, 203, 205, 207, 209, 211, 213, 216],
        [244, 247, 250, 253, 256, 259, 262, 264, 267, 270, 273, 276, 279, 282, 285, 288]
      ]
    ],
    [
      "Electro Shot with Contrary and White Herb",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary", item: "White Herb" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73],
        [41, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49],
        [31, 31, 32, 32, 32, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37]
      ]
    ],
    [
      "Electro Shot with Contrary and White Herb in the rain",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary", item: "White Herb" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      "Rain",
      [
        [41, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49],
        [41, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49],
        [31, 31, 32, 32, 32, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37]
      ]
    ],
    [
      "Electro Shot with White Herb from -2",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", item: "White Herb", boosts: { spa: -2 } } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73],
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145]
      ]
    ],
    [
      "Electro Shot from +5",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", boosts: { spa: 5 } } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [244, 247, 250, 253, 256, 259, 262, 264, 267, 270, 273, 276, 279, 282, 285, 288],
        [244, 247, 250, 253, 256, 259, 262, 264, 267, 270, 273, 276, 279, 282, 285, 288],
        [244, 247, 250, 253, 256, 259, 262, 264, 267, 270, 273, 276, 279, 282, 285, 288]
      ]
    ],
    [
      "Electro Shot from -2",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", boosts: { spa: -2 } } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [41, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49],
        [62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73],
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109]
      ]
    ],
    [
      "Electro Shot against Unaware",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      () => new Pokemon("Clefable", { nature: "Hardy", sps: { hp: 32 }, ability: "Unaware" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 102],
        [86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 102],
        [86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 102]
      ]
    ],
    [
      "Electro Shot with Metronome",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", item: "Metronome" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      4,
      undefined,
      [
        [110, 112, 113, 114, 116, 118, 119, 120, 121, 122, 124, 125, 126, 127, 128, 131],
        [172, 174, 176, 178, 181, 182, 183, 186, 188, 190, 192, 195, 196, 199, 200, 203],
        [245, 246, 250, 253, 256, 259, 261, 264, 267, 270, 274, 275, 278, 282, 285, 288],
        [329, 333, 337, 342, 346, 349, 353, 356, 360, 365, 369, 373, 376, 380, 383, 389]
      ]
    ],
    [
      "Electro Shot with Metronome in the rain",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", item: "Metronome" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      4,
      "Rain",
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [148, 149, 151, 152, 155, 156, 157, 160, 161, 163, 164, 167, 168, 170, 172, 174],
        [214, 216, 218, 221, 224, 227, 228, 231, 234, 237, 239, 241, 244, 246, 249, 252],
        [293, 296, 299, 304, 307, 310, 314, 317, 320, 325, 328, 331, 334, 338, 341, 346]
      ]
    ],
    [
      "Electro Shot with Parental Bond",
      () => new Pokemon("Kangaskhan-Mega", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Parental Bond" } as never),
      () => new Pokemon("Gardevoir", { nature: "Hardy", sps: { hp: 32 }, ability: "Synchronize" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73],
        [81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96],
        [102, 103, 104, 105, 106, 108, 109, 110, 111, 112, 114, 115, 116, 117, 118, 120]
      ]
    ],
    [
      "Electro Shot with Tera Electric",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", teraType: "Electric" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Electro Shot",
      3,
      undefined,
      [
        [138, 139, 141, 142, 145, 147, 148, 150, 151, 153, 154, 156, 157, 159, 160, 163],
        [184, 186, 189, 190, 193, 195, 196, 199, 201, 204, 205, 208, 210, 213, 214, 217],
        [229, 231, 234, 237, 240, 243, 244, 247, 250, 253, 256, 258, 261, 264, 267, 270]
      ]
    ],
    [
      "Meteor Beam",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Meteor Beam",
      3,
      undefined,
      [
        [85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 101],
        [113, 115, 116, 117, 119, 120, 121, 123, 124, 125, 127, 128, 129, 131, 132, 134],
        [141, 143, 145, 146, 148, 150, 151, 153, 155, 156, 158, 160, 161, 163, 165, 167]
      ]
    ],
    [
      "Meteor Beam in the rain",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Meteor Beam",
      3,
      "Rain",
      [
        [85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 101],
        [113, 115, 116, 117, 119, 120, 121, 123, 124, 125, 127, 128, 129, 131, 132, 134],
        [141, 143, 145, 146, 148, 150, 151, 153, 155, 156, 158, 160, 161, 163, 165, 167]
      ]
    ],
    [
      "Meteor Beam with Metronome",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", item: "Metronome" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Meteor Beam",
      3,
      undefined,
      [
        [102, 103, 104, 106, 107, 108, 109, 110, 112, 113, 114, 115, 116, 118, 119, 121],
        [158, 161, 162, 164, 167, 168, 169, 172, 174, 175, 178, 179, 181, 183, 185, 188],
        [226, 229, 232, 234, 237, 240, 242, 245, 248, 250, 253, 256, 258, 261, 264, 267]
      ]
    ],
    [
      "Meteor Beam with Sheer Force",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Sheer Force" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Meteor Beam",
      3,
      undefined,
      [
        [85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 101],
        [113, 115, 116, 117, 119, 120, 121, 123, 124, 125, 127, 128, 129, 131, 132, 134],
        [141, 143, 145, 146, 148, 150, 151, 153, 155, 156, 158, 160, 161, 163, 165, 167]
      ]
    ],
    [
      "Meteor Beam with Contrary and White Herb",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary", item: "White Herb" } as never),
      () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never),
      "Meteor Beam",
      3,
      undefined,
      [
        [57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68],
        [38, 38, 39, 39, 40, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45],
        [29, 30, 30, 30, 31, 31, 31, 32, 32, 32, 33, 33, 33, 34, 34, 35]
      ]
    ]
  ] as [string, () => Pokemon, () => Pokemon, string, number, string | undefined, number[][]][])("raises the Sp. Atk before every use of %s", (_label, attacker, defender, name, timesUsed, weather, rolls) => {
    const move = new Move(name as never, { timesUsed })

    const result = calculate(attacker(), defender(), move, new Field({ gameType: "Doubles", weather } as never))

    expect(result.damage).toEqual(rolls)
  })

  it("gives the Stellar boost only to the first use while the Sp. Atk keeps rising", () => {
    const archaludon = new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", teraType: "Stellar" } as never)
    const move = new Move("Electro Shot", { timesUsed: 3, isStellarFirstUse: true })

    const result = calculate(archaludon, new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never), move, field())

    expect(result.damage).toEqual([
      [110, 112, 113, 114, 116, 118, 119, 120, 121, 122, 124, 125, 126, 127, 128, 131],
      [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
      [153, 154, 156, 158, 160, 162, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180]
    ])
  })

  it("describes the uses of Electro Shot with the stat changes", () => {
    const archaludon = new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never)
    const move = new Move("Electro Shot", { timesUsed: 3 })

    const result = calculate(archaludon, new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never), move, field())

    expect(result.description()).toEqual("+1 32+ SpA Archaludon Electro Shot over 3 turns (stat changes considered) vs. 32 HP / 0 SpD Blissey: 368-434 (101.6 - 119.8%) -- guaranteed KO in 3 turns")
  })

  it("describes the uses of Electro Shot with Sheer Force with the stat changes", () => {
    const archaludon = new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Sheer Force" } as never)
    const move = new Move("Electro Shot", { timesUsed: 3 })

    const result = calculate(archaludon, new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never), move, field())

    expect(result.description()).toContain("over 3 turns (stat changes considered)")
  })

  it("does not describe stat changes for the uses of Electro Shot against Unaware", () => {
    const archaludon = new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never)
    const move = new Move("Electro Shot", { timesUsed: 3 })

    const result = calculate(archaludon, new Pokemon("Clefable", { nature: "Hardy", sps: { hp: 32 }, ability: "Unaware" } as never), move, field())

    expect(result.description()).not.toContain("stat changes considered")
  })

  it.each(["Electro Shot", "Meteor Beam"])("resolves the Sp. Atk raise of %s as a raise of the user", name => {
    const move = new Move(name as never)

    expect(move.selfStatChange).toEqual({ stat: "spa", stages: 1, fromSecondary: false })
    expect(move.changesStatsOverUses()).toBe(true)
  })
})

describe("Charge moves — combined attackers", () => {
  const blissey = () => new Pokemon("Blissey", { nature: "Hardy", sps: { hp: 32 }, ability: "Natural Cure" } as never)

  it.each([
    [
      "Electro Shot used once while the partner uses Draco Meteor twice",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      "Electro Shot",
      1,
      () => new Pokemon("Dragapult", { nature: "Modest", sps: { spa: 32 }, ability: "Clear Body" } as never),
      "Draco Meteor",
      2,
      undefined,
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145]
      ],
      [
        [79, 81, 81, 82, 84, 84, 85, 85, 87, 88, 88, 90, 91, 91, 93, 94],
        [40, 40, 40, 42, 42, 42, 43, 43, 43, 45, 45, 45, 46, 46, 46, 48]
      ]
    ],
    [
      "Electro Shot used three times",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      "Electro Shot",
      3,
      () => new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      undefined,
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [153, 154, 156, 158, 160, 162, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180]
      ],
      [
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]
      ]
    ],
    [
      "Electro Shot with Contrary and White Herb",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary", item: "White Herb" } as never),
      "Electro Shot",
      3,
      () => new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      undefined,
      [
        [62, 62, 63, 64, 64, 65, 66, 67, 67, 68, 69, 70, 70, 71, 72, 73],
        [41, 42, 42, 43, 43, 44, 44, 45, 45, 46, 46, 47, 47, 48, 48, 49],
        [31, 31, 32, 32, 32, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37]
      ],
      [
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]
      ]
    ],
    [
      "Electro Shot with Simple",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Simple" } as never),
      "Electro Shot",
      3,
      () => new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      undefined,
      [
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [183, 185, 187, 190, 192, 194, 196, 198, 200, 203, 205, 207, 209, 211, 213, 216],
        [244, 247, 250, 253, 256, 259, 262, 264, 267, 270, 273, 276, 279, 282, 285, 288]
      ],
      [
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]
      ]
    ],
    [
      "Electro Shot with Metronome",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart", item: "Metronome" } as never),
      "Electro Shot",
      3,
      () => new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      undefined,
      [
        [110, 112, 113, 114, 116, 118, 119, 120, 121, 122, 124, 125, 126, 127, 128, 131],
        [172, 174, 176, 178, 181, 182, 183, 186, 188, 190, 192, 195, 196, 199, 200, 203],
        [245, 246, 250, 253, 256, 259, 261, 264, 267, 270, 274, 275, 278, 282, 285, 288]
      ],
      [
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]
      ]
    ],
    [
      "Electro Shot in the rain",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      "Electro Shot",
      3,
      () => new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      "Rain",
      [
        [92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109],
        [123, 124, 126, 127, 129, 130, 131, 133, 134, 136, 137, 139, 140, 142, 143, 145],
        [153, 154, 156, 158, 160, 162, 163, 165, 167, 169, 171, 172, 174, 176, 178, 180]
      ],
      [
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]
      ]
    ],
    [
      "Electro Shot used once",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      "Electro Shot",
      1,
      () => new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      undefined,
      [[92, 93, 94, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 109]],
      [[63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]]
    ],
    [
      "Meteor Beam used three times",
      () => new Pokemon("Archaludon", { nature: "Modest", sps: { spa: 32 }, ability: "Stalwart" } as never),
      "Meteor Beam",
      3,
      () => new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      undefined,
      [
        [85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 101],
        [113, 115, 116, 117, 119, 120, 121, 123, 124, 125, 127, 128, 129, 131, 132, 134],
        [141, 143, 145, 146, 148, 150, 151, 153, 155, 156, 158, 160, 161, 163, 165, 167]
      ],
      [
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
        [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]
      ]
    ]
  ] as [string, () => Pokemon, string, number, () => Pokemon, string, number, string | undefined, number[][], number[][]][])(
    "raises the Sp. Atk before every use of %s",
    (_label, attacker, name, timesUsed, partner, partnerMove, partnerTimesUsed, weather, rolls, partnerRolls) => {
      const field = new Field({ gameType: "Doubles", weather } as never)

      const result = calculateMulti(attacker(), partner(), new Move(name as never, { timesUsed }), new Move(partnerMove as never, { timesUsed: partnerTimesUsed }), blissey(), field)

      expect(result.rollsFor(0)).toEqual(rolls)
      expect(result.rollsFor(1)).toEqual(partnerRolls)
    }
  )
})
