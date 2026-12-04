<template>
	<div v-show="state.compute == 'sy'">
		<div class="mb-3">
			<button
				v-if="!status.syzygy.running"
				type="button"
				class="btn btn-primary"
				@click="Syzygy.run"
			>
				<i class="fa-solid fa-play"/>&ensp;{{ $t("syzygy.analyze") }}
			</button>
			<button v-else class="btn btn-secondary me-3" @click="Syzygy.stop">
				<i class="fa-solid fa-stop"/>&ensp;{{ $t("common.stop") }}
			</button>
		</div>
		<div v-if="state.syzygy.header" v-text="resultText()"/>
		<table v-if="state.syzygy.lines" class="mt-3 table">
			<tr v-for="l in state.syzygy.lines" :key="l.pgn">
				<td class="align-top py-1">
					<button
						v-if="l.leaf"
						type="button"
						class="btn btn-primary px-2 py-0 m-0"
						:title="$t('common.playLine')"
						@click="Syzygy.play(l)"
					>
						<i class="fa-solid fa-play"/>
					</button>
				</td>
				<td class="align-top w-100 py-1" :style="`padding-left:${l.indent + .5}rem`">
					{{ Syzygy.format(l) }}
					<i v-if="l.searching" class="fa-solid fa-spinner fa-spin ms-2"/>
				</td>
			</tr>
		</table>
	</div>
</template>

<script setup lang="ts">
	import { useI18n } from "vue-i18n";

	import { state, status } from "app/store";
	import { Syzygy } from "app/tools/syzygy";

	const { t, te } = useI18n();

	function resultText(): string {
		const { outcome, side } = state.syzygy.header!;
		const key = "syzygy.outcome." + outcome;
		return t("syzygy.result", {
			// Unknown categories (if added by the API in the future) are shown as-is
			outcome: te(key) ? t(key as "syzygy.outcome.win") : outcome,
			side: t(side == "w" ? "common.white" : "common.black"),
		});
	}
</script>
