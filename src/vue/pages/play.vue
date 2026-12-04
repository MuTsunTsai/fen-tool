<template>
	<section :class="{ show: state.tab == 6 }">
		<div v-if="state.play.playing">
			<div class="mb-3">
				<span class="btn-gap">
					<button
						type="button"
						class="py-0 btn btn-secondary"
						:disabled="isMin()"
						@click="PLAY.move(-1)"
					>
						<i class="fa-solid fa-angles-left fa-fw"/>
					</button>
					<button
						type="button"
						class="py-0 btn btn-secondary"
						:disabled="isMin()"
						@click="PLAY.moveBy(-1)"
					>
						<i class="fa-solid fa-angle-left fa-fw"/>
					</button>
					<button
						type="button"
						class="py-0 btn btn-secondary"
						:disabled="isMax()"
						@click="PLAY.moveBy(1)"
					>
						<i class="fa-solid fa-angle-right fa-fw"/>
					</button>
					<button
						type="button"
						class="py-0 btn btn-secondary"
						:disabled="isMax()"
						@click="PLAY.move(state.play.history.length - 1)"
					>
						<i class="fa-solid fa-angles-right fa-fw"/>
					</button>
				</span>
				<span>
					<span
						class="btn step px-1 py-0 ms-3"
						:class="{ active: -1 == state.play.moveNumber }"
						@click="PLAY.goto()"
					>*</span>
				</span>
				<span v-if="status.module.chess" class="btn-gap">
					<span v-for="(h, i) in state.play.history" :key="i">
						<span v-if="state.play.history[i - 1] && state.play.history[i - 1].color == h.color">
							<span v-if="h.color == Color.white"> ... </span>
							<span v-else>{{ PLAY.number(h) }}...</span>
						</span>
						<span v-if="h.color == Color.black && i == 0" class="ms-2">{{ PLAY.number(h) }}...</span>
						<span v-if="h.color == Color.white" class="ms-2">{{ PLAY.number(h) }}.</span>
						<span class="btn step px-1 py-0" :class="{ active: i == state.play.moveNumber }" @click="PLAY.move(i)">{{
							PLAY.format(h) }}</span>
					</span>
					<template v-if="state.play.mode != PlayMode.retro">
						<span v-if="state.play.over == overState.checkmate">{{ $t("play.checkmate") }}</span>
						<span v-if="state.play.over == overState.draw">{{ $t("play.draw") }}</span>
					</template>
				</span>
			</div>
			<div class="btn-gap">
				<button class="btn btn-secondary" @click="PLAY.exit">
					{{ $t("common.exitPlaying") }}
				</button>
				<CopyButton :factory="PLAY.copyGame" class="btn-primary">
					{{ $t("play.copyGame") }}
				</CopyButton>
				<CopyButton :factory="PLAY.copyPGN" class="btn-primary">
					{{ $t("play.copyPGN") }}
				</CopyButton>
				<button v-if="env.canPaste" class="btn btn-secondary" @click="PLAY.pasteMoves">
					<i class="fa-solid fa-paste"/> {{ $t("play.pasteMoves") }}
				</button>
			</div>
			<div class="mt-2">
				<span class="me-3">{{ $t("play.symbol") }}</span>
				<div class="form-check d-inline-block me-3">
					<input
						id="sEng"
						class="form-check-input"
						type="radio"
						:checked="store.PLAY.symbol == null"
						name="SYM"
						@change="store.PLAY.symbol = null"
					>
					<label class="form-check-label" for="sEng">
						{{ $t("play.english") }}
					</label>
				</div>
				<div class="form-check d-inline-block me-3">
					<input
						id="sGer"
						class="form-check-input"
						type="radio"
						:checked="store.PLAY.symbol == 'german'"
						name="SYM"
						@change="store.PLAY.symbol = 'german'"
					>
					<label class="form-check-label" for="sGer">
						{{ $t("play.german") }}
					</label>
				</div>
				<div class="form-check d-inline-block">
					<input
						id="sUni"
						class="form-check-input"
						type="radio"
						:checked="store.PLAY.symbol == 'unicode'"
						name="SYM"
						@change="store.PLAY.symbol = 'unicode'"
					>
					<label class="form-check-label" for="sUni">
						{{ $t("play.unicode") }}
					</label>
				</div>
			</div>
			<div v-if="!isRetro()" class="mt-2">
				<Checkbox v-model="store.PLAY.ep">{{ $t("play.ep") }}</Checkbox>
			</div>
			<div class="mt-2">
				<Checkbox v-model="store.PLAY.zero">{{ $t("play.zero") }}</Checkbox>
			</div>
			<div v-if="isRetro()" class="mt-2">
				<Checkbox v-model="store.PLAY.negative">{{ $t("play.negative") }}</Checkbox>
			</div>
		</div>

		<template v-else>
			<div class="btn-gap">
				<button class="btn btn-primary" :disabled="state.popeye.playing" @click="PLAY.start">
					{{ $t("play.start") }}
				</button>
				<button
					type="button"
					class="btn btn-secondary"
					:disabled="state.popeye.playing"
					@click="FEN.reset(true)"
				>
					<i class="fa-solid fa-flag-checkered"/>&ensp;{{ $t("common.startingPosition") }}
				</button>
				<button class="btn btn-secondary" :disabled="state.popeye.playing" @click="PLAY.pasteGame">
					<i class="fa-solid fa-paste"/> {{ $t("play.pastePGN") }}
				</button>
			</div>
			<div class="mt-2 gx-3 row">
				<div class="col flex-grow-1" style="flex-basis: 22rem;">
					<div class="d-flex align-items-center flex-wrap-reverse mb-2">
						<div class="flex-grow-1 col-form-label" style="flex-basis: max-content;">
							<Radio
								v-model="state.play.turn"
								:label="$t('play.turn')"
								:text="[$t('common.white'), $t('common.black')]"
								:value="['w', 'b']"
								:disabled="state.play.mode == PlayMode.pass"
							/>
						</div>
						<div class="flex-grow-1" style="flex-basis: max-content;">
							<div class="row gx-3">
								<label class="col-auto col-form-label">{{ $t("play.mode") }}</label>
								<div class="col">
									<select v-model="state.play.mode" class="form-select" @change="updateBG">
										<option value="normal">{{ $t("play.normal") }}</option>
										<option value="pass">{{ $t("play.pass") }}</option>
										<option value="retro">{{ $t("play.retro") }}</option>
									</select>
								</div>
							</div>
						</div>
					</div>
					<div class="mb-2">
						{{ $t("play.castling") }}
						<span class="d-inline-block">
							<Checkbox v-model="state.play.castle.K" class="ms-2 d-inline-block" :disabled="isRetro()">WK</Checkbox>
							<Checkbox v-model="state.play.castle.Q" class="ms-2 d-inline-block" :disabled="isRetro()">WQ</Checkbox>
						</span>
						<span class="d-inline-block">
							<Checkbox v-model="state.play.castle.k" class="ms-2 d-inline-block" :disabled="isRetro()">BK</Checkbox>
							<Checkbox v-model="state.play.castle.q" class="ms-2 d-inline-block" :disabled="isRetro()">BQ</Checkbox>
						</span>
					</div>
				</div>
				<div class="col flex-grow-1" style="flex-basis: 22rem;">
					<div class="row gx-3 mb-2">
						<label class="col-auto col-form-label">{{ $t("play.epSquare") }}</label>
						<div class="col">
							<input
								v-model="state.play.enPassant"
								type="text"
								class="form-control"
								maxlength="2"
								:disabled="isRetro()"
							>
						</div>
					</div>
					<div class="row gx-3">
						<div class="col mb-2" style="flex-basis: 10.5rem;">
							<div class="row gx-3">
								<label class="col-auto col-form-label">{{ $t("play.halfMoves") }}</label>
								<div class="col">
									<input
										v-model.number="state.play.halfMove"
										type="number"
										class="form-control"
										min="0"
										:disabled="isRetro()"
									>
								</div>
							</div>
						</div>
						<div class="col mb-2" style="flex-basis: 10.5rem;">
							<div class="row gx-3">
								<label class="col-auto col-form-label">{{ $t("play.fullMoves") }}</label>
								<div class="col">
									<input
										v-model.number="state.play.fullMove"
										type="number"
										class="form-control"
										min="1"
										:disabled="isRetro()"
									>
								</div>
							</div>
						</div>
					</div>
					<div class="text-end">
						<button class="btn btn-secondary" @click="resetEdwards">{{ $t("play.resetSettings") }}</button>
					</div>
				</div>
			</div>
		</template>
	</section>
</template>

<script setup lang="ts">
	import { PLAY } from "app/tools/play/play";
	import { env } from "app/meta/env";
	import { state, status, store } from "app/store";
	import { updateBG } from "app/view/render";
	import CopyButton from "@/components/copyButton.vue";
	import Checkbox from "@/components/checkbox.vue";
	import Radio from "@/components/radio.vue";
	import { Color, PlayMode } from "app/meta/enum";
	import { FEN, resetEdwards } from "app/interface/squares";
	import { overState } from "app/modules/chess/types";

	const isRetro = (): boolean => state.play.mode == PlayMode.retro;

	const isMin = (): boolean => state.play.moveNumber < 0;
	const isMax = (): boolean => state.play.moveNumber >= state.play.history.length - 1;
</script>
