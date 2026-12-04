<template>
	<section :class="{ show: state.tab == 1 }">
		<div class="row mb-2">
			<div class="col flex-grow-1" style="flex-basis: 18rem;">
				<div class="row gx-3">
					<div class="col" style="flex: 1 0 15rem;">
						<div class="row gx-3 mb-2" style="flex-wrap: nowrap;">
							<label class="col-auto col-form-label">{{ $t("options.chessSet") }}</label>
							<div class="col" style="flex-basis: 6rem;">
								<select v-model="Layout.set" class="form-select">
									<option value="1echecs">1Echecs</option>
									<option value="alpha">Alpha</option>
									<option value="goodCompanion">Good Companion</option>
									<option value="kilfiger">Kilfiger</option>
									<option value="merida">Merida</option>
									<option value="mpchess">MPChess</option>
									<option value="skak">Skak</option>
								</select>
							</div>
						</div>
					</div>
					<div class="col" style="flex: 1 0 max-content;">
						<div class="row gx-3 mb-2" style="flex-wrap: nowrap;">
							<label class="col-auto col-form-label">{{ $t("options.squareSize") }}</label>
							<div class="col" style="flex: 1 1 max-content;">
								<select v-model.number="Layout.size" class="form-select">
									<option value="26">26px</option>
									<option value="32">32px</option>
									<option value="38">38px</option>
									<option value="44">44px</option>
								</select>
							</div>
						</div>
					</div>
				</div>
				<Checkbox v-model="store.board.exHigh" class="mb-2" @change="drawExport">
					{{ $t("options.highRes") }}
				</Checkbox>
				<div class="row gx-3">
					<div class="col" style="flex-basis: 15rem;">
						<div class="row gx-3 mb-2">
							<label class="col-auto col-form-label">{{ $t("options.background") }}</label>
							<div class="col">
								<select v-model="store.board.bg" class="form-select" @change="updateBG">
									<option :value="undefined">{{ $t("options.default") }}</option>
									<option value="gray">{{ $t("options.gray") }}</option>
									<option value="green">{{ $t("options.green") }}</option>
									<option value="classic">{{ $t("options.classic") }}</option>
								</select>
							</div>
						</div>
					</div>
					<div class="col" style="flex-basis: max-content;">
						<div class="row gx-3 mb-2" style="flex-wrap: nowrap;">
							<label class="col-auto col-form-label">{{ $t("options.pattern") }}</label>
							<div class="col" style="flex: 1 1 max-content;">
								<select v-model="store.board.pattern" class="form-select" @change="updateBG">
									<option :value="undefined">{{ $t("options.normal") }}</option>
									<option value="inverted">{{ $t("options.inverted") }}</option>
									<option value="mono">{{ $t("options.uncolored") }}</option>
								</select>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="col flex-grow-1 mb-2" style="flex-basis: 22rem;">
				<div class="row gx-3">
					<div class="col" style="flex-basis: 22rem;">
						<div class="row gx-3">
							<div class="col mb-2" style="flex-basis: 14rem; flex-grow: 10000;">
								<div class="row gx-3">
									<div class="col">
										<InputNumber v-model="Layout.width" :min="1" :title="$t('options.files')"/>
									</div>
									<label class="col-auto col-form-label">x</label>
									<div class="col">
										<InputNumber v-model="Layout.height" :min="1" :title="$t('options.ranks')"/>
									</div>
								</div>
							</div>
							<div class="col mb-2 text-end">
								<button
									type="button"
									class="btn btn-secondary"
									:title="$t('common.reset')"
									:aria-label="$t('common.reset')"
									@click="Layout.setDimension({ w: 8, h: 8 })"
								>
									<i class="fa-solid fa-arrows-rotate"/>
								</button>
							</div>
						</div>
					</div>
					<div class="col" style="flex-basis: 14rem;">
						<div class="row gx-3 mb-2">
							<label class="col-auto col-form-label">{{ $t("options.border") }}</label>
							<div class="col">
								<input
									type="text"
									:placeholder="$t('options.borderHint')"
									:title="$t('options.borderHint')"
									class="form-control"
									:value="store.board.border"
									@change="Layout.setBorder($event.target as HTMLInputElement)"
								>
							</div>
						</div>
					</div>
				</div>
				<Checkbox v-model="store.board.SN" @change="updateSN">{{ $t("options.useS") }}</Checkbox>
				<div class="row gx-3 align-items-baseline">
					<div class="col" style="flex-basis: 15rem;">
						<Checkbox v-model="store.board.blackWhite" @change="redraw">{{ $t("options.blackWhite") }}</Checkbox>
					</div>
					<div v-show="ready && store.board.blackWhite" class="col" style="flex-basis: 15rem;">
						<div class="row align-items-center">
							<label class="col-auto col-form-label">{{ $t("options.knightOffset") }}</label>
							<div class="col">
								<input
									v-model.number="store.board.knightOffset"
									type="range"
									class="form-range"
									min="0.25"
									max="0.75"
									step="0.025"
									@input="redraw"
								>
							</div>
						</div>
					</div>
				</div>
				<div class="d-none d-md-block">
					<Checkbox v-model="store.board.collapse" @change="resize">{{ $t("options.collapse") }}</Checkbox>
				</div>
				<Checkbox v-model="store.board.coordinates" @change="toggleCoordinates">{{ $t("options.coordinates") }}</Checkbox>
				<Checkbox v-model="store.board.fullFEN" @change="toFEN">{{ $t("options.fullFEN") }}</Checkbox>
			</div>
		</div>
		<div class="row gx-3 mb-2">
			<label class="col-auto col-form-label" for="selLanguage">{{ $t("options.language") }}</label>
			<div class="col-auto">
				<select
					id="selLanguage"
					class="form-select flag"
					:value="locale"
					@change="setLocale(($event.target as HTMLSelectElement).value)"
				>
					<option v-for="l in locales" :key="l" :value="l">
						{{ localeInfo[l].emoji }}&ensp;{{ localeInfo[l].name }}
					</option>
				</select>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
	import { onMounted, shallowRef } from "vue";
	import { useI18n } from "vue-i18n";

	import { store, state } from "app/store";
	import { redraw, updateBG, drawExport } from "app/view/render";
	import { resize, setOption, Layout } from "app/interface/layout";
	import { toFEN, updateSN } from "app/interface/squares";
	import Checkbox from "@/components/checkbox.vue";
	import InputNumber from "@/components/inputNumber.vue";
	import { localeInfo, locales, setLocale } from "app/i18n";

	const { locale } = useI18n();

	const ready = shallowRef(false);
	const TIMEOUT = 50;
	onMounted(() => setTimeout(() => ready.value = true, TIMEOUT));

	function toggleCoordinates(): void {
		setOption({}, true);
	}
</script>
