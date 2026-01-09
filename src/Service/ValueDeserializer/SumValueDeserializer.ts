import ValueDeserializerInterface from "./ValueDeserializerInterface"
import { SerializedValueType } from "../../Model/Value/ValueInterface"
import SumValue from "../../Model/Value/SumValue"
import GameDeserializer from "../GameDeserializer"

export default class SumValueDeserializer implements ValueDeserializerInterface {
  private serializer: GameDeserializer | undefined = undefined

  public supports(payload: SerializedValueType): boolean {
    return payload.type === "sum"
  }

  public deserialize(payload: SerializedValueType): SumValue {
    if (this.serializer === undefined) {
      throw new Error("Unable to deserialize SumValue")
    }

    return new SumValue(
      this.serializer.deserializeValue(
        payload.payload.left as SerializedValueType,
      ),
      this.serializer.deserializeValue(
        payload.payload.right as SerializedValueType,
      ),
    )
  }

  public setSerializer(serializer: GameDeserializer): void {
    this.serializer = serializer
  }
}
