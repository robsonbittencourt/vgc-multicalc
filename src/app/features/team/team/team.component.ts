import { Component, computed, CUSTOM_ELEMENTS_SCHEMA, inject, input, model, output, signal, viewChild } from "@angular/core"
import { CdkDrag, CdkDragDrop, CdkDropList } from "@angular/cdk/drag-drop"
import { MatIcon } from "@angular/material/icon"
import { WidgetComponent } from "@shared/widget/widget.component"
import { CalcStore, CombinedAttacker } from "@store/calc-store"
import { CustomSet } from "@store/custom-set"
import { ExportPokemonButtonComponent } from "@features/buttons/export-pokemon-button/export-pokemon-button.component"
import { ImportPokemonButtonComponent } from "@features/buttons/import-pokemon-button/import-pokemon-button.component"
import { CopyToBoxButtonComponent } from "@features/boxes/copy-to-box-button/copy-to-box-button.component"
import { FromBoxButtonComponent } from "@features/boxes/from-box-button/from-box-button.component"
import { SaveSetButtonComponent } from "@features/buttons/save-set-button/save-set-button.component"
import { PokemonBuildComponent } from "@features/pokemon-build/pokemon-build/pokemon-build.component"
import { GUARANTEED_SUCCESS } from "@features/pokemon-build/utils/success-chance"
import { OptimizationCost } from "@features/pokemon-build/sp-optimizer/sp-optimizer"
import { PokemonTabComponent, TabSelection } from "@features/team/pokemon-tab/pokemon-tab.component"
import { Pokemon, TeamMember } from "@multicalc/model"
import { SnackbarService } from "@app/services/snackbar.service"
import { Stats } from "@multicalc/types"
import { KoThreshold, OptimizationStatus, SurvivalThreshold, TargetCoverage } from "@multicalc/sp-optimizer"
import { DeviceDetectorService } from "@app/services/device-detector.service"
import { TranslatePipe } from "@shared/localize/translate.pipe"

@Component({
  selector: "app-team",
  templateUrl: "./team.component.html",
  styleUrls: ["./team.component.scss"],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    MatIcon,
    CdkDropList,
    CdkDrag,
    WidgetComponent,
    PokemonTabComponent,
    ImportPokemonButtonComponent,
    ExportPokemonButtonComponent,
    SaveSetButtonComponent,
    CopyToBoxButtonComponent,
    FromBoxButtonComponent,
    PokemonBuildComponent,
    TranslatePipe
  ]
})
export class TeamComponent {
  store = inject(CalcStore)
  private snackbar = inject(SnackbarService)
  deviceDetectorService = inject(DeviceDetectorService)

  pokemonId = input<string>()
  isAttacker = input(false)
  addTargetMode = input(false)
  optimizationStatus = input<OptimizationStatus | "idle">("idle")
  optimizationKoChance = input<number | null>(null)
  optimizedEvs = input<Stats | null>(null)
  optimizedNature = input<string | null>(null)
  optimizationImpossible = input<boolean>(false)
  optimizationCoverage = input<TargetCoverage | null>(null)
  optimizationCosts = input<OptimizationCost[]>([])
  combinedAttackers = input<CombinedAttacker[]>([])
  offerAccuracyStage = input<boolean>(false)

  copyDestination = input<string>()

  isOverCopyDestination = input(false)

  copyRequested = output<string>()
  memberDragStarted = output<string>()
  memberDragEnded = output<void>()
  boxSetDuplicated = output<string>()
  boxSetReleased = output<string>()
  teamMemberSelected = output<string>()
  targetAddedByName = output<string>()
  targetAddedFromBox = output<CustomSet>()
  optimizeRequested = output<{ updateNature: boolean; keepOffensiveSps: boolean; survivalThreshold: SurvivalThreshold }>()
  offensiveOptimizeRequested = output<{ koThreshold: KoThreshold; keepOtherSps: boolean; updateNature: boolean; partnerKeepOtherSps: boolean; partnerUpdateNature: boolean }>()
  optimizationApplied = output<void>()
  optimizationDiscarded = output<void>()
  optimizerSuccessChance = model(GUARANTEED_SUCCESS)

  private combineArmed = signal(false)

  combineDamageActive = computed(() => this.combineArmed() || this.store.secondAttackerId() != "")

  dropTab(event: CdkDragDrop<unknown>) {
    if (this.isOverCopyDestination()) {
      this.copyRequested.emit(this.store.team().teamMembers[event.previousIndex].pokemon.id)
    } else {
      this.store.reorderTeamMembers(event.previousIndex, event.currentIndex)
    }

    this.memberDragEnded.emit()
  }

  pokemonBuild = viewChild<PokemonBuildComponent>("pokemonBuild")

  pokemonOnEdit = computed(() => {
    const pokemon = this.store.findNullablePokemonById(this.pokemonId() ?? "")
    return pokemon || this.store.team().activePokemon()
  })

  addingPokemon = model(false)

  buildPokemonId = computed(() => (this.addingPokemon() || this.addTargetMode() ? undefined : this.pokemonId()))

  isAddMode = computed(() => this.addingPokemon() || this.addTargetMode())

  showAddTab = computed(() => !this.store.team().isFull())

  canImportPokemon = computed(() => !this.store.team().isFull())

  private hasRealPokemonOnEdit = computed(() => {
    const pokemon = this.pokemonOnEdit()
    return pokemon != undefined
  })

  canDuplicatePokemon = computed(() => !this.isAddMode() && this.deviceDetectorService.isDesktop() && this.teamMemberOnEdit() && this.hasRealPokemonOnEdit() && !this.store.team().isFull())

  canExportPokemon = computed(() => this.hasRealPokemonOnEdit())

  teamMemberOnEdit = computed(() => {
    const onEdit = this.pokemonOnEdit()

    if (onEdit == undefined) return true
    if (this.boxSetOnEdit()) return false
    if (this.store.belongsToCombinedPair(onEdit.id)) return true

    const active = this.store.team().activePokemon()

    return active != undefined && onEdit.equals(active)
  })

  targetOnEdit = computed(() => {
    const onEdit = this.pokemonOnEdit()

    if (onEdit == undefined) return false
    if (this.boxSetOnEdit()) return true

    return this.store.isDisplayedOpponent(onEdit.id) && !this.store.team().teamMembers.some(member => member.pokemon.id === onEdit.id)
  })

  boxSetOnEdit = computed(() => this.store.isBoxSet(this.pokemonId() ?? ""))

  isInBoxes = computed(() => this.copyDestination() !== undefined)

  canPickFromBox = computed(() => !this.isInBoxes() && (this.isAddMode() || !this.hasRealPokemonOnEdit()))

  isBuildLocked = computed(() => this.boxSetOnEdit() && !this.isEditingCustomSet())

  isEditingCustomSet = computed(() => this.store.isEditingCustomSet())

  exitCustomSetEditMode() {
    this.store.exitCustomSetEditMode()
  }

  scrollToPokemonSelector() {
    this.pokemonBuild()?.scrollToPokemonSelector()
  }

  focusPokemonSelector() {
    this.pokemonBuild()?.focusPokemonSelector()
  }

  startAddingPokemon() {
    this.addingPokemon.set(true)

    setTimeout(() => this.pokemonBuild()?.focusPokemonSelector(), 0)
  }

  pokemonAdded(pokemonName: string) {
    if (this.addTargetMode()) {
      this.addingPokemon.set(false)
      this.targetAddedByName.emit(pokemonName)

      return
    }

    const id = this.store.addPokemonToTeam(pokemonName)

    this.store.activateTeamMemberByPokemonId(id)
    this.addingPokemon.set(false)
    this.teamMemberSelected.emit(id)
  }

  addFromBox(set: CustomSet) {
    if (this.addTargetMode()) {
      this.addingPokemon.set(false)
      this.targetAddedFromBox.emit(set)

      return
    }

    const id = this.store.addPokemonToTeam(set.basePokemonName)

    this.store.selectCustomSet(id, set.id)
    this.store.activateTeamMemberByPokemonId(id)
    this.addingPokemon.set(false)
    this.teamMemberSelected.emit(id)
  }

  backToActivePokemon() {
    const active = this.store.team().activePokemon()

    if (active != undefined) {
      this.activatePokemon(active.id)
    } else {
      this.startAddingPokemon()
    }
  }

  activatePokemon(pokemonId: string) {
    this.addingPokemon.set(false)
    this.store.clearActiveSet()

    if (!this.store.belongsToCombinedPair(pokemonId)) {
      if (this.combineArmed()) {
        this.selectedPokemon(pokemonId)

        if (this.store.secondAttackerId() != "") {
          this.combineArmed.set(false)
        }
      } else {
        this.selectedPokemonRemovingSecond(pokemonId)
      }
    }

    setTimeout(() => {
      const onEdit = this.pokemonOnEdit()

      if (onEdit == undefined) {
        this.pokemonBuild()?.focusPokemonSelector()
      } else {
        this.pokemonBuild()?.showDefaultView()
      }
    }, 0)

    this.teamMemberSelected.emit(pokemonId)
  }

  activateSecondPokemon(pokemonId: string) {
    if (this.isAttacker()) {
      this.selectedPokemon(pokemonId)
    } else {
      this.selectedPokemonRemovingSecond(pokemonId)
    }
  }

  private selectedPokemon(pokemonId: string) {
    const members = this.store.team().teamMembers

    const active1 = members[0].pokemon.id == this.store.attackerId() || members[0].pokemon.id == pokemonId
    const active2 = members[1]?.pokemon.id == this.store.attackerId() || members[1]?.pokemon.id == pokemonId
    const active3 = members[2]?.pokemon.id == this.store.attackerId() || members[2]?.pokemon.id == pokemonId
    const active4 = members[3]?.pokemon.id == this.store.attackerId() || members[3]?.pokemon.id == pokemonId
    const active5 = members[4]?.pokemon.id == this.store.attackerId() || members[4]?.pokemon.id == pokemonId
    const active6 = members[5]?.pokemon.id == this.store.attackerId() || members[5]?.pokemon.id == pokemonId

    if (pokemonId != this.store.attackerId()) {
      this.store.updateSecondAttacker(pokemonId)
    }

    this.store.updateTeamMembersActive(active1, active2, active3, active4, active5, active6)
  }

  private selectedPokemonRemovingSecond(pokemonId: string) {
    const members = this.store.team().teamMembers

    this.store.updateSecondAttacker("")

    const active1 = members[0].pokemon.id == pokemonId
    const active2 = members[1]?.pokemon.id == pokemonId
    const active3 = members[2]?.pokemon.id == pokemonId
    const active4 = members[3]?.pokemon.id == pokemonId
    const active5 = members[4]?.pokemon.id == pokemonId
    const active6 = members[5]?.pokemon.id == pokemonId

    this.store.updateTeamMembersActive(active1, active2, active3, active4, active5, active6)
  }

  canShowDeleteButton(): boolean {
    return this.hasRealPokemonOnEdit()
  }

  duplicatePokemon() {
    const previousTeam = this.store.team()
    const memberId = this.pokemonOnEdit()!.id
    const team = previousTeam.duplicateMember(memberId)

    this.store.replaceActiveTeam(team)
    this.snackbar.open("Pokémon duplicated")
  }

  removePokemon() {
    const previousTeam = this.store.team()
    const activeMember = previousTeam.teamMembers.find(teamMember => teamMember.pokemon.id === this.pokemonOnEdit()!.id)!
    const team = previousTeam.removeMember(activeMember.pokemon.id)
    const wasInCombinedPair = this.store.belongsToCombinedPair(activeMember.pokemon.id)

    this.store.replaceActiveTeam(team)

    if (wasInCombinedPair) {
      this.store.updateSecondAttacker("")
    }

    const newActive = team.activePokemon()

    if (newActive != undefined) {
      this.teamMemberSelected.emit(newActive.id)
    } else {
      this.startAddingPokemon()
    }

    this.snackbar.open("Pokémon deleted")
  }

  selectSecondAttacker() {
    if (this.combineDamageActive()) {
      this.selectedPokemonRemovingSecond(this.store.attackerId())
      this.combineArmed.set(false)

      return
    }

    this.combineArmed.set(true)
  }

  isSecondSelection(teamMember: TeamMember) {
    return teamMember.pokemon.id === this.store.secondAttackerId()
  }

  tabSelection(teamMember: TeamMember): TabSelection {
    if (this.isSecondSelection(teamMember)) return this.isAttacker() ? "second" : "none"

    return teamMember.active ? "primary" : "none"
  }

  canShowCombineButton() {
    if (!this.isAttacker() || !this.hasRealPokemonOnEdit()) return false
    if (this.store.team().teamMembers.length < 2) return false

    return this.pokemonOnEdit()!.id !== this.store.secondAttackerId()
  }

  pokemonImported(pokemon: Pokemon | Pokemon[]) {
    const wasAddingPokemon = this.addingPokemon()
    const previousTeam = this.store.team()
    const importedPokemon = pokemon as Pokemon
    const memberOnEditId = this.pokemonOnEdit()?.id
    const isReplacingTeamMember = !wasAddingPokemon && memberOnEditId != undefined && previousTeam.teamMembers.some(t => t.pokemon.id === memberOnEditId)
    const team = isReplacingTeamMember ? previousTeam.replaceMember(memberOnEditId!, importedPokemon) : previousTeam.addMember(importedPokemon)

    this.store.replaceActiveTeam(team)

    if (wasAddingPokemon) {
      this.store.activateTeamMemberByPokemonId(importedPokemon.id)
    }

    this.addingPokemon.set(false)
    this.teamMemberSelected.emit(importedPokemon.id)
    this.snackbar.open("Pokémon imported")
  }
}
