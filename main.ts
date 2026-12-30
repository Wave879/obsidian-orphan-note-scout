import { Notice, Plugin } from "obsidian";
import { reportText, SCANNERS } from "../../src/scanners";
export default class FreeScoutPlugin extends Plugin {
  onload(): void {
    const scanner = SCANNERS["orphan-note-scout"];
    this.addCommand({ id: "scan-orphan-note-scout", name: scanner.command, callback: () => new Notice(reportText("orphan-note-scout", scanner.run(this.app)), 12000) });
  }
}