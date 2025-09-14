import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { $data, $port } from "@/lib";
import { useStore } from "@nanostores/react";

export default function Connect(): JSX.Element | void {
  const portStore = useStore($port);
  async function connect(): Promise<void> {
    const port = await navigator.serial.requestPort();
    try {
      await port.open({ baudRate: 115200 });
      $port.set(port);

      if (!port.readable) throw new Error("port is not readable");
      const textDecoder = new TextDecoderStream();
      port.readable.pipeTo(
        textDecoder.writable as WritableStream<Uint8Array<ArrayBufferLike>>,
      );
      const reader = textDecoder.readable.getReader();

      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          reader.releaseLock();
          break;
        }
        buffer += value;
        let lines = buffer.split("\n");
        buffer = lines.pop()!;
        for (const line of lines) {
          const readings = line.trim().split(",");
          const temp: { wavelength: string; value: number }[] = [];
          for (let i = 0; i < readings.length; i++) {
            const parts = readings[i].split("=");
            const wavelength = parts.at(0)!;
            const value = Number(parts.at(1));
            temp.push({ wavelength, value });
          }
          $data.set(temp);
        }
      }
    } catch (err) {
      await port.close();
      $port.set(null);

      if (err instanceof Error) console.error(err.message);
      else console.error(err);
    }
  }
  if (portStore === null) return <Button onClick={connect}>Kapcsolódás</Button>;
}
