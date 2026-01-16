
export type UnitInFloatRange <T extends number> = `${T}` extends `0.${string}` | '0' | '1' ? T : never