import { calculate, calculateMulti, Field, Move, Pokemon } from "@calc"

const field = () => new Field({ gameType: "Doubles" })
const teraBlast = (timesUsed: number) => new Move("Tera Blast", { timesUsed, isStellarFirstUse: true })
const mew = () => new Pokemon("Mew", { nature: "Hardy", sps: { hp: 32 }, ability: "Synchronize" } as never)

describe("Tera Blast Stellar — Attack and Sp. Atk lowered after every use", () => {
  it.each([
    [
      "a special attacker",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42],
        [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32]
      ]
    ],
    [
      "a physical attacker",
      () => new Pokemon("Mew", { nature: "Adamant", sps: { atk: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42],
        [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32]
      ]
    ],
    [
      "Attack just above Sp. Atk",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 31 }, ability: "Synchronize", teraType: "Stellar" } as never),
      [
        [58, 59, 59, 60, 60, 61, 61, 62, 64, 64, 65, 65, 66, 66, 67, 68],
        [33, 33, 33, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 38, 38, 39],
        [24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 29]
      ]
    ],
    [
      "Sp. Atk just above Attack",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 31, spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      [
        [58, 59, 59, 60, 60, 61, 61, 62, 64, 64, 65, 65, 66, 66, 67, 68],
        [33, 33, 33, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 38, 38, 39],
        [24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 29]
      ]
    ],
    [
      "Attack and Sp. Atk at different stages",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", boosts: { atk: -1, spa: 1 }, teraType: "Stellar" } as never),
      [
        [86, 88, 88, 89, 90, 91, 92, 94, 95, 95, 96, 97, 98, 100, 101, 102],
        [48, 49, 49, 50, 50, 51, 51, 52, 53, 53, 54, 54, 55, 55, 56, 57],
        [33, 33, 33, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 38, 38, 39]
      ]
    ],
    [
      "Contrary",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [79, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93],
        [105, 106, 107, 109, 110, 111, 112, 114, 115, 116, 117, 119, 120, 121, 122, 124]
      ]
    ],
    [
      "Simple",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Simple", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32],
        [18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 20, 21, 21, 21, 21, 22]
      ]
    ],
    [
      "Sheer Force",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Sheer Force", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42],
        [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32]
      ]
    ],
    [
      "White Herb",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", item: "White Herb", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [53, 54, 54, 55, 56, 56, 57, 57, 58, 59, 59, 60, 61, 61, 62, 63],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42]
      ]
    ],
    [
      "Contrary and White Herb",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary", item: "White Herb", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [79, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93],
        [105, 106, 107, 109, 110, 111, 112, 114, 115, 116, 117, 119, 120, 121, 122, 124]
      ]
    ],
    [
      "Clear Amulet",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", item: "Clear Amulet", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42],
        [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32]
      ]
    ],
    [
      "Metronome",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", item: "Metronome", teraType: "Stellar" } as never),
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [42, 43, 43, 43, 44, 44, 46, 46, 47, 47, 47, 48, 48, 49, 49, 50],
        [38, 38, 38, 39, 39, 39, 41, 41, 41, 42, 42, 42, 43, 43, 43, 45]
      ]
    ],
    [
      "stats already at -5",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", boosts: { atk: -5, spa: -5 }, teraType: "Stellar" } as never),
      [
        [19, 19, 19, 19, 19, 20, 20, 20, 20, 20, 22, 22, 22, 22, 22, 23],
        [14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 17],
        [14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 17]
      ]
    ],
    [
      "Parental Bond",
      () => new Pokemon("Kangaskhan-Mega", { nature: "Adamant", sps: { atk: 32 }, ability: "Parental Bond", teraType: "Stellar" } as never),
      [
        [74, 74, 76, 77, 77, 78, 79, 80, 80, 82, 83, 84, 84, 85, 86, 88],
        [12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14],
        [31, 31, 32, 32, 32, 33, 33, 34, 34, 34, 35, 35, 35, 36, 36, 37],
        [5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7],
        [21, 21, 21, 22, 22, 22, 22, 23, 23, 23, 23, 24, 24, 24, 24, 25],
        [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5]
      ]
    ],
    [
      "Terapagos-Stellar",
      () => new Pokemon("Terapagos-Stellar", { nature: "Modest", sps: { spa: 32 }, ability: "Teraform Zero", teraType: "Stellar" } as never),
      [
        [76, 77, 78, 79, 79, 80, 82, 83, 83, 84, 85, 86, 86, 88, 89, 90],
        [50, 52, 52, 53, 53, 54, 54, 55, 55, 56, 56, 58, 58, 59, 59, 60],
        [38, 38, 40, 40, 40, 41, 41, 41, 42, 42, 43, 43, 43, 44, 44, 46]
      ]
    ]
  ] as [string, () => Pokemon, number[][]][])("lowers both attacking stats after every use with %s", (_label, attacker, rolls) => {
    const result = calculate(attacker(), mew(), teraBlast(3), field())

    expect(result.damage).toEqual(rolls)
  })

  it("keeps the damage of every use against Unaware", () => {
    const attacker = new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never)

    const result = calculate(attacker, new Pokemon("Mew", { nature: "Hardy", sps: { hp: 32 }, ability: "Unaware" } as never), teraBlast(3), field())

    expect(result.damage).toEqual([
      [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
      [53, 54, 54, 55, 56, 56, 57, 57, 58, 59, 59, 60, 61, 61, 62, 63],
      [53, 54, 54, 55, 56, 56, 57, 57, 58, 59, 59, 60, 61, 61, 62, 63]
    ])
    expect(result.description()).not.toContain("stat changes considered")
  })

  it("does not lower the stats of a Tera Blast of another Tera Type", () => {
    const attacker = new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", teraType: "Fire" } as never)

    const result = calculate(attacker, mew(), teraBlast(3), field())

    expect(result.damage).toEqual([
      [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
      [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75],
      [63, 64, 64, 66, 66, 67, 67, 69, 69, 70, 70, 72, 72, 73, 73, 75]
    ])
    expect(result.description()).not.toContain("stat changes considered")
  })

  it("describes the uses with the stat changes", () => {
    const attacker = new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never)

    const result = calculate(attacker, mew(), teraBlast(3), field())

    expect(result.description()).toEqual("32+ SpA Tera Stellar (First Use) Mew Tera Blast (100 BP) over 3 turns (stat changes considered) vs. 32 HP / 0 SpD Mew: 126-150 (60.8 - 72.4%) -- not a KO")
  })
})

describe("Tera Blast Stellar — combined attackers", () => {
  it.each([
    [
      "the partner using a move once",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      3,
      () => new Pokemon("Sylveon", { nature: "Hardy", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42],
        [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32]
      ],
      [
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87]
      ]
    ],
    [
      "a physical attacker",
      () => new Pokemon("Mew", { nature: "Adamant", sps: { atk: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      3,
      () => new Pokemon("Sylveon", { nature: "Hardy", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42],
        [27, 27, 27, 28, 28, 28, 29, 29, 29, 30, 30, 30, 31, 31, 31, 32]
      ],
      [
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87]
      ]
    ],
    [
      "Contrary and White Herb",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Contrary", item: "White Herb", teraType: "Stellar" } as never),
      3,
      () => new Pokemon("Sylveon", { nature: "Hardy", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [79, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93],
        [105, 106, 107, 109, 110, 111, 112, 114, 115, 116, 117, 119, 120, 121, 122, 124]
      ],
      [
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87]
      ]
    ],
    [
      "Attack just above Sp. Atk",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 31 }, ability: "Synchronize", teraType: "Stellar" } as never),
      3,
      () => new Pokemon("Sylveon", { nature: "Hardy", sps: { spa: 32 }, ability: "Pixilate" } as never),
      "Moonblast",
      1,
      [
        [58, 59, 59, 60, 60, 61, 61, 62, 64, 64, 65, 65, 66, 66, 67, 68],
        [33, 33, 33, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 38, 38, 39],
        [24, 24, 25, 25, 25, 26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 29]
      ],
      [
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87],
        [73, 73, 75, 76, 76, 78, 78, 79, 79, 81, 82, 82, 84, 84, 85, 87]
      ]
    ],
    [
      "a single use while the partner uses Draco Meteor twice",
      () => new Pokemon("Mew", { nature: "Modest", sps: { spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      1,
      () => new Pokemon("Dragapult", { nature: "Modest", sps: { spa: 32 }, ability: "Clear Body" } as never),
      "Draco Meteor",
      2,
      [
        [64, 65, 65, 66, 67, 67, 68, 68, 70, 71, 71, 72, 73, 73, 74, 76],
        [35, 36, 36, 36, 37, 37, 38, 38, 39, 39, 39, 40, 40, 41, 41, 42]
      ],
      [
        [102, 103, 105, 106, 108, 108, 109, 111, 112, 114, 114, 115, 117, 118, 120, 121],
        [51, 52, 52, 54, 54, 54, 55, 55, 57, 57, 57, 58, 58, 60, 60, 61]
      ]
    ]
  ] as [string, () => Pokemon, number, () => Pokemon, string, number, number[][], number[][]][])("lowers both attacking stats after every use with %s", (_label, attacker, timesUsed, partner, partnerMove, partnerTimesUsed, rolls, partnerRolls) => {
    const result = calculateMulti(attacker(), partner(), teraBlast(timesUsed), new Move(partnerMove as never, { timesUsed: partnerTimesUsed }), mew(), field())

    expect(result.rollsFor(0)).toEqual(rolls)
    expect(result.rollsFor(1)).toEqual(partnerRolls)
  })

  it("gives the Stellar boost only to the first use of a move used over several turns", () => {
    const sylveon = new Pokemon("Sylveon", { nature: "Modest", sps: { spa: 32 }, ability: "Pixilate", teraType: "Stellar" } as never)
    const partner = new Pokemon("Mew", { nature: "Hardy", sps: { spa: 32 }, ability: "Synchronize" } as never)

    const result = calculateMulti(sylveon, partner, new Move("Moonblast", { timesUsed: 3, isStellarFirstUse: true }), new Move("Psychic"), mew(), field())

    expect(result.rollsFor(0)).toEqual([
      [108, 110, 110, 112, 112, 114, 116, 116, 118, 120, 120, 122, 124, 124, 126, 128],
      [81, 82, 82, 84, 84, 85, 87, 87, 88, 90, 90, 91, 93, 93, 94, 96],
      [81, 82, 82, 84, 84, 85, 87, 87, 88, 90, 90, 91, 93, 93, 94, 96]
    ])
    expect(result.rollsFor(1)).toEqual([
      [33, 33, 33, 33, 34, 34, 35, 35, 36, 36, 36, 36, 37, 37, 38, 39],
      [33, 33, 33, 33, 34, 34, 35, 35, 36, 36, 36, 36, 37, 37, 38, 39],
      [33, 33, 33, 33, 34, 34, 35, 35, 36, 36, 36, 36, 37, 37, 38, 39]
    ])
  })
})
