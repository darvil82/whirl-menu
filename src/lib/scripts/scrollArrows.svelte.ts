import type { Direction1D } from "./utils.svelte";

interface SideArrowData {
    show?: () => boolean;
    onclick: (e?: MouseEvent) => void;
    keyDownPredicate?: () => boolean;
}

export class ScrollArrows {
    private arrowsData?: { [key in Direction1D]: SideArrowData } = $state();

    public setData(data: typeof this.arrowsData) {
        this.arrowsData = data;
    }

    public getData(side: Direction1D) {
        return this.arrowsData?.[side];
    }
}