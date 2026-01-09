import ValueInterface, { SerializedValueType } from "./Value/ValueInterface"
import FighterStatus from "./FighterStatus"

export type SerializedFighterType = {
  id: string
  type: "me" | "enemy"
  value: SerializedValueType
  position: string
  status: FighterStatus
}

export default interface FighterInterface {
  id: string
  type: "me" | "enemy"
  clone(): FighterInterface
  value: ValueInterface
  toJSON(): SerializedFighterType
  position: string
  toString(): string
  status: FighterStatus
  setStatus(status: FighterStatus): FighterInterface
}
