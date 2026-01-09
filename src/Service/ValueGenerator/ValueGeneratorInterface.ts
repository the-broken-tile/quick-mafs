import ValueInterface from "../../Model/Value/ValueInterface"

export default interface ValueGeneratorInterface {
  supports(value: number, level: number): boolean
  generate(value: number, level: number): ValueInterface
}
