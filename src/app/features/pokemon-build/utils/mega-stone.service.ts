import { inject, Injectable } from "@angular/core"
import { getMoveset } from "@data/moveset-data"
import { BATTLE_BOND_BOOSTS, CalcStore, SPECIAL_ORDER_BOOSTS } from "@store/calc-store"
import { getBaseName, getMegaFormName, isMega, isMegaStone, isMegaStoneCompatible } from "@multicalc/model"

const SPECIAL_ORDER = "Special Order"

@Injectable({ providedIn: "root" })
export class MegaStoneService {
  private store = inject(CalcStore)

  isMegaStone(item: string): boolean {
    return isMegaStone(item)
  }

  isMegaStoneCompatible(pokemonName: string, item: string): boolean {
    return isMegaStoneCompatible(pokemonName, item)
  }

  getBaseFormAbility(pokemonId: string): string | null {
    return this.store.findPokemonById(pokemonId)?.baseFormAbility ?? null
  }

  getBaseName(megaName: string): string {
    return getBaseName(megaName)
  }

  isMega(pokemonName: string): boolean {
    return isMega(pokemonName)
  }

  hasMegaForm(pokemonName: string, item: string): boolean {
    return isMegaStone(item) || pokemonName.includes("-Mega")
  }

  toggleMega(pokemonId: string, currentName: string, currentItem: string) {
    const pokemon = this.store.findPokemonById(pokemonId)

    if (!pokemon) return

    const currentAbility = pokemon.ability.name

    if (isMega(currentName)) {
      const previousAbility = pokemon.baseFormAbility
      const baseName = getBaseName(currentName, previousAbility)
      this.store.name(pokemonId, baseName)
      this.store.baseFormAbility(pokemonId, undefined)

      if (currentAbility === SPECIAL_ORDER) {
        this.store.releaseAbilityBoosts(pokemonId, SPECIAL_ORDER_BOOSTS)
      }

      if (pokemon.battleBondActive && !this.store.findPokemonById(pokemonId).canHaveBattleBond) {
        this.store.releaseAbilityBoosts(pokemonId, BATTLE_BOND_BOOSTS)
        this.store.battleBond(pokemonId, false)
      }

      if (previousAbility) {
        this.store.ability(pokemonId, previousAbility)

        if (previousAbility === "Flash Fire") {
          this.store.abilityOn(pokemonId, pokemon.fireBoost)
        }
      } else {
        this.store.ability(pokemonId, this.getAbilityFromMoveset(baseName))
      }
    } else {
      const newName = getMegaFormName(currentName, currentItem)

      this.store.name(pokemonId, newName)
      this.store.baseFormAbility(pokemonId, currentAbility)
      const megaAbility = this.getAbilityFromMoveset(newName)
      this.store.ability(pokemonId, megaAbility)

      if (megaAbility === SPECIAL_ORDER) {
        this.store.applyAbilityBoosts(pokemonId, SPECIAL_ORDER_BOOSTS)
      }

      if (currentAbility === "Flash Fire") {
        this.store.fireBoost(pokemonId, pokemon.ability.on)
      }
    }
  }

  private getAbilityFromMoveset(pokemonName: string): string {
    return getMoveset(pokemonName)!.ability
  }

  getMegaStoneSprite(item: string): string {
    return item.toLowerCase().replace(/\s+/g, "-")
  }
}
