<template>
	<div v-show="state.compute == 'py'">
		<div v-show="!state.popeye.playing && !state.popeye.editMap">
			<textarea
				v-model="state.popeye.input"
				class="form-control mb-2"
				rows="5"
				:disabled="state.popeye.running"
				:placeholder="placeholder"
			/>
			<div class="mb-3 row gx-2">
				<div class="col">
					<div class="w-passive-100">
						<button
							type="button"
							class="btn btn-secondary"
							:disabled="state.popeye.running"
							style="overflow: hidden; white-space: nowrap; text-overflow: ellipsis; max-width: 100%;"
							@click="Popeye.editMap"
						>
							<i class="fa-solid fa-pen-to-square"/>&ensp;{{ $t("popeye.mapping") }}
						</button>
					</div>
				</div>
				<div class="col-auto text-end">
					<div class="btn-gap">
						<button
							v-if="!state.popeye.running && state.popeye.output"
							type="button"
							class="btn btn-secondary"
							:disabled="state.popeye.error"
							@click="Popeye.play"
						>
							{{ $t("popeye.playSolution") }}
						</button>
						<span v-if="!state.popeye.running">
							<button
								v-if="state.play.playing || !state.popeye.input.trim()"
								type="button"
								class="btn btn-primary disabled"
								:title="state.play.playing ? $t('popeye.exitPlayFirst') : $t('popeye.inputFirst')"
							>
								<i class="fa-solid fa-play"/>&ensp;{{ $t("popeye.run") }}
							</button>
							<button
								v-else
								type="button"
								class="btn btn-primary"
								:title="$t('popeye.runTitle')"
								@click="Popeye.run"
							>
								<i class="fa-solid fa-play"/>&ensp;{{ $t("popeye.run") }}
							</button>
						</span>
						<button
							v-else
							type="button"
							class="btn btn-secondary"
							@click="Popeye.cancel"
						>
							<i class="fa-solid fa-stop"/>&ensp;{{ $t("common.cancel") }}
						</button>
					</div>
				</div>
			</div>
		</div>
		<div v-if="!state.popeye.playing && state.popeye.editMap">
			<textarea
				v-model="state.popeye.mapping"
				class="form-control mb-2"
				rows="5"
				:placeholder="$t('popeye.mapPlaceholder')"
			/>
			<div class="mb-3 row">
				<div class="col">
					<div class="btn-gap">
						<button type="button" class="btn btn-primary" @click="Popeye.saveMap">
							{{ $t("popeye.saveSetting") }}
						</button>
						<button type="button" class="btn btn-secondary" @click="state.popeye.editMap = false">
							{{ $t("common.cancel") }}
						</button>
					</div>
				</div>
				<div class="col-auto text-end">
					<button type="button" class="btn btn-secondary" @click="Popeye.resetMap">
						{{ $t("common.reset") }}
					</button>
				</div>
			</div>
		</div>
		<div v-if="state.popeye.playing" class="mb-3 row">
			<div class="col">
				<div class="btn-gap">
					<button
						type="button"
						class="btn btn-secondary"
						:disabled="state.popeye.index <= 0"
						@click="Popeye.move(0)"
					>
						<i class="fa-solid fa-angles-left fa-fw"/>
					</button>
					<button
						type="button"
						class="btn btn-secondary"
						:disabled="state.popeye.index <= 0"
						@click="Popeye.moveBy(-1)"
					>
						<i class="fa-solid fa-angle-left fa-fw"/>
					</button>
					<button
						type="button"
						class="btn btn-secondary"
						:disabled="state.popeye.index >= state.popeye.steps.length - 1"
						@click="Popeye.moveBy(1)"
					>
						<i class="fa-solid fa-angle-right fa-fw"/>
					</button>
					<button
						type="button"
						class="btn btn-secondary"
						:disabled="state.popeye.index >= state.popeye.steps.length - 1"
						@click="Popeye.move(state.popeye.steps.length - 1)"
					>
						<i class="fa-solid fa-angles-right fa-fw"/>
					</button>
				</div>
			</div>
			<div class="col-auto text-end">
				<button type="button" class="btn btn-secondary" @click="Popeye.exit">
					{{ $t("common.exitPlaying") }}
				</button>
			</div>
		</div>
		<div
			v-show="state.popeye.output && state.tab == 7"
			id="Output"
			class="form-control"
			@click="Popeye.step($event)"
			v-html="state.popeye.output"
		/>
		<div class="mt-2 row">
			<div class="col">
				<a href="https://github.com/thomas-maeder/popeye/blob/master/py-engl.txt" target="_blank">
					{{ $t("popeye.docs") }}
				</a>
			</div>
			<div class="col text-end">
				<CopyButton v-if="state.popeye.intOutput" :factory="Popeye.copyAPI" class="btn-secondary">
					{{ $t("popeye.copyAPI") }}
				</CopyButton>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
	import { computed } from "vue";
	import { useI18n } from "vue-i18n";

	import { state } from "app/store";
	import { Popeye } from "app/tools/popeye/popeye";
	import CopyButton from "@/components/copyButton.vue";

	const { t } = useI18n();

	// The Popeye instructions themselves are not translated.
	const placeholder = computed(() => t("popeye.example") + "\n=============\nStipulation #2\nOption Variation");
</script>
