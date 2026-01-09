export type SerializedValueType = {
  type: string
  payload: Record<string, any>
}

export default interface ValueInterface {
  toString(): string
  normalize(): number
  clone(): ValueInterface
  toJSON(): SerializedValueType
}
