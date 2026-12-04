<template>
	<div v-show="state.compute == 'sf'">
		<div v-if="status.stockfish.status < StockfishStatus.ready">
			<div class="mb-3">{{ $t("stockfish.needDownload") }}</div>
			<button
				v-if="status.stockfish.status == StockfishStatus.notDownloaded"
				type="button"
				class="btn btn-primary"
				@click="Stockfish.download"
			>
				<i class="fa-solid fa-download"/>&ensp;{{ $t("stockfish.download", [STOCKFISH_DOWNLOAD_SIZE]) }}
			</button>
			<button
				v-else
				type="button"
				class="btn btn-primary"
				disabled
			>
				<i class="fa-solid fa-download"/>&ensp;{{ $t("stockfish.downloading") }}&ensp;<i class="fa-solid fa-spinner fa-spin"/>
			</button>
			<div
				v-if="status.stockfish.status == StockfishStatus.downloading"
				class="progress mt-3"
				role="progressbar"
				:aria-label="$t('stockfish.downloading')"
				aria-valuemin="0"
				aria-valuemax="100"
				:aria-valuenow="percentage"
			>
				<div class="progress-bar" :style="{ width: percentage + '%' }">{{ percentage }}%</div>
			</div>
		</div>
		<div v-else>
			<div v-if="status.stockfish.running < StockfishRunning.running" class="row align-items-baseline">
				<div class="col" style="flex-basis: 12rem;">
					<div class="row gx-3 mb-2">
						<label class="col-auto col-form-label">{{ $t("stockfish.depth") }}</label>
						<div class="col">
							<InputNumber v-model="store.Stockfish.depth" :min="1" :title="$t('stockfish.depthTitle')"/>
						</div>
					</div>
				</div>
				<div class="col" style="flex-basis: 11rem;">
					<div class="row gx-3 mb-2">
						<label class="col-auto col-form-label">{{ $t("stockfish.lines") }}</label>
						<div class="col">
							<InputNumber v-model="store.Stockfish.lines" :min="1" :title="$t('stockfish.linesTitle')"/>
						</div>
					</div>
				</div>
				<div class="col mb-2" style="flex-basis: 10rem;">
					<Checkbox v-model="store.Stockfish.study" :disabled="store.Stockfish.lines <= 1">{{ $t("stockfish.study") }}</Checkbox>
				</div>
			</div>

			<div class="btn-gap">
				<button
					v-if="!status.stockfish.running"
					type="button"
					class="btn btn-primary"
					@click="Stockfish.analyze"
				>
					<i class="fa-solid fa-play"/>&ensp;{{ $t("stockfish.analyze") }}
				</button>
				<button v-else-if="status.stockfish.running == StockfishRunning.starting" disabled class="btn btn-primary">
					<i class="fa-solid fa-play"/>&ensp;{{ $t("stockfish.initializing") }}
				</button>
				<button
					v-else
					type="button"
					class="btn btn-secondary"
					@click="Stockfish.stop"
				>
					<i class="fa-solid fa-stop"/>&ensp;{{ $t("common.stop") }}
				</button>
			</div>

			<div class="mt-3">
				<div v-if="state.stockfish.depth">
					<span>{{ $t("stockfish.currentDepth", [state.stockfish.depth]) }}</span>
					<span v-if="status.stockfish.running == StockfishRunning.running">
						/{{ store.Stockfish.depth }} <i class="fa-solid fa-spinner fa-spin ms-2"/>
					</span>
				</div>
				<div v-if="state.stockfish.mate">
					{{ mateText() }}
				</div>
				<div v-else-if="state.stockfish.score">
					{{ $t("stockfish.score", [state.stockfish.score]) }}
				</div>
				<div v-if="state.stockfish.header.length">
					{{ $t("stockfish.unique") }}<br>
					{{ Stockfish.format(state.stockfish.header) }}<br>
					{{ $t("stockfish.andThen") }}
				</div>
				<table class="table">
					<tbody>
						<tr v-for="line in state.stockfish.lines.filter(l => l && l.moves.length)" :key="line.pgn">
							<td class="align-top">
								<div class="nowrap">{{ line.score }}</div>
								<div class="mt-2">
									<button
										type="button"
										class="btn btn-primary px-2 py-0 m-0"
										:title="$t('common.playLine')"
										@click="Stockfish.play(line)"
									>
										<i class="fa-solid fa-play"/>
									</button>
								</div>
							</td>
							<td class="align-top w-100" v-text="Stockfish.format(line.moves)"/>
						</tr>
					</tbody>
				</table>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
	import { computed } from "vue";
	import { useI18n } from "vue-i18n";

	import { store, state, status } from "app/store";
	import { StockfishStatus, StockfishRunning } from "app/meta/enum";
	import { Stockfish, STOCKFISH_DOWNLOAD_SIZE } from "app/tools/stockfish";
	import Checkbox from "@/components/checkbox.vue";
	import InputNumber from "@/components/inputNumber.vue";

	const { t } = useI18n();

	const PERCENT = 100;
	const percentage = computed(() => Math.floor(status.stockfish.progress * PERCENT));

	function mateText(): string {
		const [side, n] = state.stockfish.mate as unknown as [string, number];
		return t("stockfish.mate", { side: t(side == "White" ? "common.white" : "common.black"), n });
	}
</script>
