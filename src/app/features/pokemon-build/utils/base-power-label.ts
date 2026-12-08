export function basePowerLabel(basePower: number | undefined): string {
  return basePower === undefined ? "—" : String(basePower)
}
