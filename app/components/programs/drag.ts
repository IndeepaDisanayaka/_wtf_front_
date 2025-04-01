import { createRef } from "react";

export default class Drage {
    private ref = createRef<HTMLDivElement>();
    private isDown: boolean;
    private startX: number;
    private scrollX: number;

    constructor() {
        this.isDown = false;
        this.startX = 0;
        this.scrollX = 0;
    }

    public getRef = () => {
        return this.ref;
    };

    private isMouse(event: any): event is React.MouseEvent {
        return event.clientX !== undefined;
    }

    private getX(event: React.MouseEvent | React.TouchEvent): number {
        return this.isMouse(event) ? event.clientX : event.touches[0].clientX;
    }

    public move = (event: React.MouseEvent | React.TouchEvent) => {
        if (!this.isDown || !this.ref.current) return;

        let x = this.getX(event);
        this.ref.current.scrollLeft = this.scrollX - (x - this.startX);

        // Prevents default scrolling behavior
        event.preventDefault();
    };

    public onUp = () => {
        this.isDown = false;
    };

    public onDown = (event: React.MouseEvent | React.TouchEvent) => {
        this.isDown = true;
        this.startX = this.getX(event);
        this.scrollX = this.ref.current?.scrollLeft ?? 0;
    };
}
