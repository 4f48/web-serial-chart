import { atom, type WritableAtom } from "nanostores";

export const $port: WritableAtom<SerialPort | null> = atom(null);
export const $data: WritableAtom<{ wavelength: string; value: number }[]> =
  atom([]);
