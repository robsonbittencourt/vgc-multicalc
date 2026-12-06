import { Component } from "@angular/core"
import { WidgetComponent } from "@shared/widget/widget.component"
import { ProbabilityCardComponent } from "./probability-card/probability-card.component"

@Component({
  selector: "app-general-probability",
  imports: [WidgetComponent, ProbabilityCardComponent],
  templateUrl: "./general-probability.component.html",
  styleUrl: "./general-probability.component.scss"
})
export class GeneralProbabilityComponent {
  criticalHitCard = {
    title: "Critical hit",
    headers: ["Turns", "One of your", "One of opponent", "One of four"],
    rows: [
      ["1", "8.16%", "8.16%", "15.65%"],
      ["2", "15.65%", "15.65%", "28.78%"],
      ["3", "22.75%", "22.75%", "40.00%"],
      ["4", "29.20%", "29.20%", "49.50%"],
      ["5", "35.00%", "35.00%", "57.50%"]
    ],
    cellWidths: [1, 1, 1.3, 1]
  }

  protectCard = {
    title: "Protect",
    headers: ["Times", "Success", "In a Row", "Both", "Both in a Row"],
    rows: [
      ["1x", "100%", "100%", "100%", "100%"],
      ["2x", "33%", "33%", "11%", "11%"],
      ["3x", "11%", "3.7%", "1.2%", "0.14%"],
      ["4x", "3.7%", "0.14%", "0.14%", "0.00019%"],
      ["5x", "1.2%", "0.0017%", "0.015%", "0.0000000287%"]
    ],
    cellWidths: [0.8, 1, 1, 1, 1.3]
  }

  turnsToSleepCard = {
    title: "Turns to sleep",
    headers: ["Turns", "Chance"],
    rows: [
      ["1 turn", "100%"],
      ["2 turns", "66.7%"],
      ["3 turns", "0%"]
    ]
  }

  wakeUpFromSleepCard = {
    title: "Wake up from sleep",
    headers: ["Condition", "Chance to wake up"],
    rows: [
      ["If it is turn 1 after sleep", "0%"],
      ["If it is turn 2 after sleep", "33.3%"],
      ["If it is turn 3 after sleep", "100%"]
    ]
  }

  fullyParalyzedCard = {
    title: "Fully paralyzed",
    headers: ["Turns", "1x", "2x", "3x", "4x", "5x"],
    rows: [
      ["1", "12.5%", "-", "-", "-", "-"],
      ["2", "23.4%", "1.6%", "-", "-", "-"],
      ["3", "33.0%", "4.1%", "0.2%", "-", "-"],
      ["4", "41.4%", "7.2%", "0.7%", "0.02%", "-"],
      ["5", "48.7%", "10.5%", "1.5%", "0.11%", "0.003%"]
    ]
  }

  freezeCard = {
    title: "Freeze",
    headers: ["Duration", "Chance to thaw", "Chance to freeze"],
    rows: [
      ["1 turn", "25%", "75%"],
      ["2 turns", "43.75%", "56.25%"],
      ["3 turns", "100%", "0%"]
    ]
  }

  snapOutOfConfusionCard = {
    title: "Snap out of confusion",
    headers: ["Duration", "Snap out of confusion", "Hurts itself"],
    rows: [
      ["1 turn", "0%", "33%"],
      ["2 turns", "25%", "55%"],
      ["3 turns", "50%", "70%"],
      ["4 turns", "75%", "80%"],
      ["5 turns", "100%", "0%"]
    ]
  }

  multiHitMovesCard = {
    title: "Multi hit moves",
    headers: ["Times", "Probability", "One critical hit"],
    rows: [
      ["2 hits", "35%", "8.17%"],
      ["3 hits", "35%", "12.08%"],
      ["4 hits", "15%", "15.84%"],
      ["5 hits", "15%", "19.46%"]
    ]
  }
}
