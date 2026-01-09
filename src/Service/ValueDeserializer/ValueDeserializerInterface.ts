import ValueInterface, {
  SerializedValueType,
} from "../../Model/Value/ValueInterface"
import GameDeserializer from "../GameDeserializer"

export default interface ValueDeserializerInterface {
  supports(payload: SerializedValueType): boolean
  deserialize(payload: SerializedValueType): ValueInterface
  setSerializer?(serializer: GameDeserializer): void
}
