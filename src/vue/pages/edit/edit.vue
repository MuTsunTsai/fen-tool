<template>
	<section :class="{ show: state.tab == 0 }">
		<div class="mb-3 btn-gap">
			<span class="d-inline-block">
				<button
					type="button"
					class="btn btn-secondary"
					:disabled="noEditing()"
					:title="$t('edit.empty')"
					@click="FEN.empty"
				>
					<i class="fa-solid fa-trash-can"/>
					<span>&ensp;{{ $t("edit.empty") }}</span>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:disabled="noEditing()"
					:title="$t('common.startingPosition')"
					@click="FEN.reset()"
				>
					<i class="fa-solid fa-flag-checkered"/>
					<span>&ensp;{{ $t("common.startingPosition") }}</span>
				</button>
			</span>
			<span class="btn-group">
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.shiftLeft')"
					:disabled="noEditing()"
					@click="shiftBy(-1, 0)"
				>
					<i class="fa-solid fa-arrow-left"/>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.shiftRight')"
					:disabled="noEditing()"
					@click="shiftBy(1, 0)"
				>
					<i class="fa-solid fa-arrow-right"/>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.shiftUp')"
					:disabled="noEditing()"
					@click="shiftBy(0, -1)"
				>
					<i class="fa-solid fa-arrow-up"/>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.shiftDown')"
					:disabled="noEditing()"
					@click="shiftBy(0, 1)"
				>
					<i class="fa-solid fa-arrow-down"/>
				</button>
			</span>
			<span class="btn-group">
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.rotateCcw')"
					:disabled="noEditing()"
					@click="rotateBy(-1)"
				>
					<i class="fa-solid fa-rotate-left"/>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.rotateCw')"
					:disabled="noEditing()"
					@click="rotateBy(1)"
				>
					<i class="fa-solid fa-rotate-right"/>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.mirrorH')"
					:disabled="noEditing()"
					@click="mirrorBy('-')"
				>
					<i class="fa-solid fa-arrows-left-right"/>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.mirrorV')"
					:disabled="noEditing()"
					@click="mirrorBy('|')"
				>
					<i class="fa-solid fa-arrows-up-down"/>
				</button>
			</span>
			<span class="btn-group">
				<button
					type="button"
					class="btn btn-secondary px-2"
					:title="$t('edit.allBlack')"
					:disabled="noEditing()"
					@click="FEN.color(-1)"
				>
					<i class="fa-solid fa-chess-king fa-fw text-black shadow-white"/>
				</button>
				<button
					type="button"
					class="btn btn-secondary px-2"
					:title="$t('edit.allNeutral')"
					:disabled="noEditing()"
					@click="FEN.color(0)"
				>
					<i v-if="!store.board.blackWhite" class="fa-solid fa-chess-king fa-fw shadow-neutral" style="color:gray;"/>
					<template v-else>
						<i class="fa-solid fa-chess-king fa-fw text-black shadow-white"/><i
							class="fa-solid fa-chess-king fa-fw text-white shadow-black"
							style="margin-left:-1.25em; clip-path: polygon(51.5% 0, 100% 0, 100% 100%, 51.5% 100%);"
						/>
					</template>
				</button>
				<button
					type="button"
					class="btn btn-secondary px-2"
					:title="$t('edit.allWhite')"
					:disabled="noEditing()"
					@click="FEN.color(1)"
				>
					<i class="fa-solid fa-chess-king fa-fw text-white shadow-black"/>
				</button>
			</span>
			<span class="btn-group">
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.switchSide')"
					:disabled="noEditing()"
					@click="FEN.invert(false)"
				>
					<i class="fa-solid fa-chess-king text-black shadow-white"/>&ensp;<i
						class="fa-solid fa-arrows-left-right"
					/>&ensp;<i
						class="fa-solid fa-chess-king text-white shadow-black"
					/>
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.switchCase')"
					:disabled="noEditing()"
					@click="FEN.invert(true)"
				>
					A&ensp;<i class="fa-solid fa-arrows-left-right"/>&ensp;a
				</button>
				<button
					v-if="!store.board.SN"
					type="button"
					class="btn btn-secondary"
					:title="$t('edit.fixSN', { option: $t('options.useS') })"
					:disabled="noEditing()"
					@click="FEN.fixSN()"
				>
					S&ensp;<i class="fa-solid fa-arrow-right"/>&ensp;N
				</button>
			</span>
		</div>

		<div class="text-end btn-gap">
			<span class="d-inline-block">
				<CopyButton v-if="store.feature.janko" :factory="API.copyJanko" class="btn-primary">
					{{ $t("edit.janko") }}
				</CopyButton>
				<CopyButton v-if="status.envReady && !env.isTouch" :factory="() => copyImage(getBlob)" class="btn-primary">
					{{ $t("edit.copyImage") }}
				</CopyButton>
				<CopyButton :factory="API.copyUrl" class="btn-primary">
					{{ $t("edit.imageUrl") }}
				</CopyButton>
			</span>
			<span class="d-inline-block">
				<ShareButton/>
				<a
					id="Save"
					class="btn btn-primary"
					download="board.png"
					@click="onSave"
				>
					<i class="fa-solid fa-download"/>&ensp;{{ $t("edit.save") }}
				</a>
			</span>
		</div>

		<div v-if="status.envReady && env.isTop" class="mt-3 d-none d-md-block text-end">
			<div class="d-inline-block">
				<div class="form-check form-switch">
					<input
						id="sSplit"
						v-model="state.split"
						class="form-check-input"
						type="checkbox"
						role="switch"
					>
					<label class="form-check-label" for="sSplit">{{ $t("edit.split") }}</label>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
	import { store, state, status, noEditing } from "app/store";
	import { env } from "app/meta/env";
	import { API } from "app/tools/api";
	import { copyImage } from "app/interface/copy";
	import { getBlob } from "app/view/render";
	import CopyButton from "@/components/copyButton.vue";
	import { stopAnimation } from "app/view/animation";
	import { replace, createSnapshot, FEN } from "app/interface/squares";
	import { shift, mirror, rotate } from "app/meta/fen";
	import { setOption } from "app/interface/layout";
	import ShareButton from "./shareButton.vue";

	function shiftBy(dx: number, dy: number): void {
		stopAnimation(true);
		const { w, h } = store.board;
		replace(shift(createSnapshot(), dx, dy, w, h));
	}

	function mirrorBy(d: string): void {
		stopAnimation(true);
		const { w, h } = store.board;
		replace(mirror(createSnapshot(), d, w, h));
	}

	function rotateBy(d: number): void {
		stopAnimation(true);
		const { w, h } = store.board;
		if(w !== h) setOption({ w: h, h: w });
		replace(rotate(createSnapshot(), d, w, h));
	}

	function onSave(): void {
		gtag("event", "img_save");
	}

</script>
