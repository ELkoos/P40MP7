import { describe, expect, it } from "vitest";
import { EXTERNAL_MIC, audioConstraints, realMicId } from "../src/app/recorder";

describe("źródło mikrofonu", () => {
  it("domyślny mikrofon: audio true", () => expect(audioConstraints("")).toBe(true));
  it("konkretne urządzenie: exact deviceId", () => expect(audioConstraints("7")).toEqual({ deviceId: { exact: "7" } }));
  it("zewnętrzny: bez redukcji echa i bez deviceId", () =>
    expect(audioConstraints(EXTERNAL_MIC)).toEqual({ echoCancellation: false, noiseSuppression: false, autoGainControl: false }));
  it("VAD dostaje pusty deviceId dla zewnętrznego", () => {
    expect(realMicId(EXTERNAL_MIC)).toBe("");
    expect(realMicId("7")).toBe("7");
  });
});
