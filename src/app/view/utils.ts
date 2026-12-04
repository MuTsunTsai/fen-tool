import type { BoardOptions, DimensionInfo } from "app/meta/option";

export interface DrawContext {
	info: DimensionInfo;
	assets: CanvasImageSource;
	options: BoardOptions;
	dpr: number;
}

type CreateResult = [HTMLCanvasElement, CanvasRenderingContext2D];

export function createCanvasAndCtx(): CreateResult {
	const canvas = document.createElement("canvas");
	return [canvas, canvas.getContext("2d")!];
}
