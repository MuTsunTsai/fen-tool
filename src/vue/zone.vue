<template>
	<div class="text-center">
		<div class="d-inline-block" style="overflow: hidden;">
			<div
				id="Zone"
				class="d-inline-flex justify-content-center text-center collapse flex-wrap-reverse"
				:class="{ collapse: status.collapse }"
			>
				<div id="EditZone" class="flex-grow-0 pb-4" :style="{ textAlign: editZoneAlign() }">
					<div class="d-inline-block position-relative">
						<canvas id="SN"/>
						<div id="Squares">
							<div v-show="noEditing()" class="play-mask"/>
						</div>
					</div>
				</div>
				<div id="DragZone" class="flex-grow-0 pb-4">
					<div
						class="position-relative d-inline-block"
						:class="{ 'mb-3': status.hor }"
						style="line-height: 0;"
						role="application"
					>
						<canvas id="CN"/>
						<div class="loader" :class="{ show: status.loading }">
							<div class="h-100 d-flex align-items-center justify-content-center">
								<i class="display-1 fa-solid fa-spinner fa-spin"/>
							</div>
						</div>
						<img id="PV">
					</div>
					<canvas
						v-show="!hideTemplate()"
						id="TP"
						:class="{ 'ms-4': !status.hor }"
						role="menu"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
	import { status, noEditing, hideTemplate } from "app/store";

	import type { CSSProperties } from "vue";

	function editZoneAlign(): CSSProperties["text-align"] {
		if(!status.collapse) return "unset";
		return status.hor ? "center" : "start";
	}
</script>
