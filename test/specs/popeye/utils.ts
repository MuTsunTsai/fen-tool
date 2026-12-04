import { pieceMap } from "app/meta/popeye/base";
import { parseSolution } from "app/meta/popeye/popeye";

export function parse(input: string, fen: string, output: string): string[] {
	const result: string[] = [];
	const factory = (text: string, position: string): string => {
		result.push(position);
		return text;
	};
	parseSolution(input, fen, output, factory);
	return result;
}

/** Custom piece mapping shared by tests involving fairy pieces. */
export function useCustomPieceMap(): void {
	pieceMap.custom = () => ({
		"*1B": "25",
		"*2Q": "G",
		"*1Q": "KA",
	});
}
