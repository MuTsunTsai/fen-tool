<template>
	<section v-show="state.tab == 7" :class="{ show: state.tab == 7 }">
		<div class="mb-3">
			<Radio
				v-model="state.compute"
				:label="$t('compute.tool')"
				:text="['Popeye', 'Stockfish', 'Syzygy']"
				:value="['py', 'sf', 'sy']"
			/>
		</div>
		<Popeye/>
		<Stockfish/>
		<Syzygy/>
	</section>
</template>

<script setup lang="ts">
	import { state } from "app/store";
	import Popeye from "./popeye.vue";
	import Stockfish from "./stockfish.vue";
	import Syzygy from "./syzygy.vue";
	import Radio from "@/components/radio.vue";
</script>
