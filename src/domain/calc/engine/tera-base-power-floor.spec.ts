import { calculate, calculateMulti, Field, Move, Pokemon } from "@calc"

const field = () => new Field({ gameType: "Doubles" })
const mew = () => new Pokemon("Mew", { nature: "Hardy", sps: { hp: 32 }, ability: "Synchronize" } as never)

describe("Tera base power floor of 60 over the uses", () => {
  it.each([
    [
      "Acid Spray with Tera Stellar",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      "Acid Spray",
      3,
      [
        [35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 40, 40, 40, 41, 41, 42],
        [39, 39, 40, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45, 45, 46],
        [57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68]
      ]
    ],
    [
      "Power-Up Punch with Tera Stellar",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      "Power-Up Punch",
      3,
      [
        [17, 18, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 20, 21],
        [14, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17],
        [19, 19, 20, 20, 20, 20, 20, 21, 21, 21, 21, 22, 22, 22, 22, 23]
      ]
    ],
    [
      "Acid Spray with Tera Stellar and Metronome",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", item: "Metronome", teraType: "Stellar" } as never),
      "Acid Spray",
      3,
      [
        [35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 40, 40, 40, 41, 41, 42],
        [47, 47, 48, 48, 48, 49, 49, 50, 50, 52, 52, 53, 53, 54, 54, 55],
        [80, 81, 83, 83, 84, 85, 85, 87, 88, 88, 90, 91, 91, 92, 94, 95]
      ]
    ],
    [
      "Power-Up Punch with Tera Stellar and Metronome",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", item: "Metronome", teraType: "Stellar" } as never),
      "Power-Up Punch",
      3,
      [
        [17, 18, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 20, 20, 21],
        [17, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 20, 20, 20],
        [27, 27, 28, 28, 28, 28, 28, 29, 29, 29, 29, 31, 31, 31, 31, 32]
      ]
    ],
    [
      "Power-Up Punch with Tera Stellar and Parental Bond",
      () => new Pokemon("Kangaskhan-Mega", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Parental Bond", teraType: "Stellar" } as never),
      "Power-Up Punch",
      3,
      [
        [20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 23, 23, 23, 23, 23, 24],
        [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6],
        [22, 22, 23, 23, 23, 23, 24, 24, 24, 24, 25, 25, 25, 25, 26, 26],
        [6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8],
        [33, 33, 34, 34, 35, 35, 35, 36, 36, 37, 37, 37, 38, 38, 39, 39],
        [9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11]
      ]
    ],
    [
      "Power-Up Punch used once with Tera Stellar and Parental Bond",
      () => new Pokemon("Kangaskhan-Mega", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Parental Bond", teraType: "Stellar" } as never),
      "Power-Up Punch",
      1,
      [
        [20, 20, 20, 21, 21, 21, 21, 21, 22, 22, 23, 23, 23, 23, 23, 24],
        [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6]
      ]
    ],
    [
      "Acid Spray with Tera Poison",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", teraType: "Poison" } as never),
      "Acid Spray",
      3,
      [
        [43, 45, 45, 45, 46, 46, 46, 48, 48, 48, 49, 49, 49, 51, 51, 52],
        [85, 87, 88, 88, 90, 91, 91, 93, 94, 94, 96, 97, 97, 99, 100, 102],
        [129, 130, 132, 133, 135, 136, 138, 139, 141, 142, 144, 145, 147, 148, 150, 153]
      ]
    ],
    [
      "Power-Up Punch with Tera Fighting and Parental Bond",
      () => new Pokemon("Kangaskhan-Mega", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Parental Bond", teraType: "Fighting" } as never),
      "Power-Up Punch",
      3,
      [
        [25, 25, 25, 26, 26, 27, 27, 27, 27, 27, 28, 28, 28, 29, 29, 30],
        [9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 11],
        [50, 50, 51, 51, 52, 53, 53, 54, 54, 55, 56, 56, 57, 57, 58, 59],
        [15, 15, 15, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 18],
        [75, 75, 76, 77, 78, 79, 80, 81, 81, 82, 84, 84, 85, 86, 87, 88],
        [21, 21, 21, 21, 22, 22, 22, 23, 23, 23, 24, 24, 24, 24, 24, 25]
      ]
    ],
    [
      "Acid Spray with Terapagos-Stellar",
      () => new Pokemon("Terapagos-Stellar", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Teraform Zero", teraType: "Stellar" } as never),
      "Acid Spray",
      3,
      [
        [42, 43, 43, 43, 44, 44, 46, 46, 47, 47, 47, 48, 48, 49, 49, 50],
        [83, 84, 85, 86, 86, 88, 89, 90, 91, 92, 92, 94, 95, 96, 97, 98],
        [124, 125, 127, 128, 130, 131, 133, 134, 136, 137, 138, 140, 142, 143, 144, 146]
      ]
    ]
  ] as [string, () => Pokemon, string, number, number[][]][])("raises the base power to 60 only while the Tera type still boosts %s", (_label, attacker, name, timesUsed, rolls) => {
    const move = new Move(name as never, { timesUsed, isStellarFirstUse: true })

    const result = calculate(attacker(), mew(), move, field())

    expect(result.damage).toEqual(rolls)
  })

  it.each([
    [
      "Acid Spray with Tera Stellar",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", teraType: "Stellar" } as never),
      "Acid Spray",
      [
        [35, 36, 36, 36, 37, 37, 37, 38, 38, 38, 40, 40, 40, 41, 41, 42],
        [39, 39, 40, 40, 40, 41, 41, 42, 42, 43, 43, 44, 44, 45, 45, 46],
        [57, 58, 59, 59, 60, 61, 61, 62, 63, 63, 64, 65, 65, 66, 67, 68]
      ],
      [
        [144, 147, 148, 150, 151, 153, 154, 156, 159, 160, 162, 163, 165, 166, 168, 171],
        [217, 220, 222, 225, 228, 229, 232, 235, 238, 240, 243, 246, 247, 250, 253, 256],
        [288, 292, 295, 298, 303, 306, 309, 312, 316, 319, 322, 325, 330, 333, 336, 340]
      ]
    ],
    [
      "Acid Spray with Tera Poison",
      () => new Pokemon("Mew", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Synchronize", teraType: "Poison" } as never),
      "Acid Spray",
      [
        [43, 45, 45, 45, 46, 46, 46, 48, 48, 48, 49, 49, 49, 51, 51, 52],
        [85, 87, 88, 88, 90, 91, 91, 93, 94, 94, 96, 97, 97, 99, 100, 102],
        [129, 130, 132, 133, 135, 136, 138, 139, 141, 142, 144, 145, 147, 148, 150, 153]
      ],
      [
        [144, 147, 148, 150, 151, 153, 154, 156, 159, 160, 162, 163, 165, 166, 168, 171],
        [217, 220, 222, 225, 228, 229, 232, 235, 238, 240, 243, 246, 247, 250, 253, 256],
        [288, 292, 295, 298, 303, 306, 309, 312, 316, 319, 322, 325, 330, 333, 336, 340]
      ]
    ],
    [
      "Acid Spray with Terapagos-Stellar",
      () => new Pokemon("Terapagos-Stellar", { nature: "Hardy", sps: { atk: 32, spa: 32 }, ability: "Teraform Zero", teraType: "Stellar" } as never),
      "Acid Spray",
      [
        [42, 43, 43, 43, 44, 44, 46, 46, 47, 47, 47, 48, 48, 49, 49, 50],
        [83, 84, 85, 86, 86, 88, 89, 90, 91, 92, 92, 94, 95, 96, 97, 98],
        [124, 125, 127, 128, 130, 131, 133, 134, 136, 137, 138, 140, 142, 143, 144, 146]
      ],
      [
        [144, 147, 148, 150, 151, 153, 154, 156, 159, 160, 162, 163, 165, 166, 168, 171],
        [217, 220, 222, 225, 228, 229, 232, 235, 238, 240, 243, 246, 247, 250, 253, 256],
        [288, 292, 295, 298, 303, 306, 309, 312, 316, 319, 322, 325, 330, 333, 336, 340]
      ]
    ]
  ] as [string, () => Pokemon, string, number[][], number[][]][])("raises the base power to 60 only while the Tera type still boosts %s over the turns of combined attackers", (_label, attacker, name, rolls, partnerRolls) => {
    const partner = new Pokemon("Sylveon", { nature: "Hardy", sps: { spa: 32 }, ability: "Pixilate" } as never)

    const result = calculateMulti(attacker(), partner, new Move(name as never, { timesUsed: 3, isStellarFirstUse: true }), new Move("Moonblast"), mew(), field())

    expect(result.rollsFor(0)).toEqual(rolls)
    expect(result.rollsFor(1)).toEqual(partnerRolls)
  })
})
