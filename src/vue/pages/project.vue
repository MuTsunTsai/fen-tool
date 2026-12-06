<template>
	<section :class="{ show: state.tab == 8 }">
		<input
			id="project_file"
			type="file"
			class="d-none"
			accept=".fentool,.olv,.yml,.yaml,.pgn"
			@change="open($event.target)"
		>
		<div class="btn-gap">
			<div class="btn-group">
				<button type="button" class="btn btn-primary pe-2" @click="Project.add()">
					<i class="fa-solid fa-plus"/>&ensp;{{ $t("project.add") }}
				</button>
				<button
					type="button"
					class="ps-2 btn btn-primary dropdown-toggle dropdown-toggle-split"
					data-bs-toggle="dropdown"
					aria-haspopup="true"
					aria-expanded="false"
				>
					<span class="visually-hidden">{{ $t("project.toggleDropdown") }}</span>
				</button>
				<div class="dropdown-menu">
					<div class="dropdown-item" @click="Project.add(true)">{{ $t("project.addPopeye") }}</div>
				</div>
			</div>

			<label for="project_file" class="btn btn-secondary" :title="$t('project.openTitle')">
				<i class="fa-regular fa-folder-open"/>&ensp;{{ $t("project.open") }}
			</label>
			<a
				:href="status.envReady ? Project.link.value : undefined"
				download="project.fentool"
				class="btn btn-secondary"
				:title="$t('project.saveTitle')"
				@click="Project.save()"
			>
				<i class="fa-solid fa-download"/>&ensp;{{ $t("project.save") }}
			</a>
			<button class="btn btn-secondary" :title="$t('project.clearTitle')" @click="Project.reset()">
				<i class="fa-regular fa-file"/>&ensp;{{ $t("project.clear") }}
			</button>
		</div>
		<div v-if="status.envReady" class="mt-3" @mousedown.stop>
			<div v-if="!store.project.length" class="p-1">
				<div class="d-flex flex-wrap">
					<div style="flex-basis: max-content;">
						{{ $t("project.empty") }}&nbsp;
					</div>
					<div style="flex-basis: max-content;">
						{{ $t("project.emptyHint", { add: $t("project.add") }) }}
					</div>
				</div>
			</div>
			<SlickList
				v-model:list="store.project"
				axis="xy"
				:distance="env.isTouch ? 0 : 10"
				class="thumbnail-container"
				:class="{ sorting: sorting }"
				:press-delay="env.isTouch ? 200 : 0"
				helper-class="thumbnail-ghost"
				@sort-start="sorting = true"
				@sort-end="sorting = false"
			>
				<SlickItem v-for="(item, i) of store.project" :key="item.id" :index="i">
					<div class="thumbnail-wrapper" :class="{ touch: env.isTouch }" @dragstart.prevent>
						<img
							:fen="getFen(item)"
							class="thumbnail"
							:class="{ disabled: noEditing() }"
							@click="set(item)"
						>
						<i class="fa-solid fa-circle-xmark text-danger" @click="Project.remove(i)"/>
					</div>
				</SlickItem>
			</SlickList>
		</div>
	</section>
</template>

<script setup lang="ts">
	import { SlickList, SlickItem } from "vue-slicksort";
	import { shallowRef } from "vue";

	import { store, state, status, noEditing } from "app/store";
	import { env } from "app/meta/env";
	import { Project } from "app/tools/project/project";
	import { setFEN } from "app/interface/squares";
	import { toNormalFEN } from "app/meta/popeye/popeye";
	import { getPopeyeFEN } from "app/tools/popeye/popeye";

	import type { ProjectEntry } from "app/tools/project/entry";

	const sorting = shallowRef(false);

	function set(item: ProjectEntry): void {
		if(noEditing()) return;
		setFEN(getFen(item));
		if(item.popeye) {
			state.tab = 7;
			state.compute = "py";
			state.popeye.input = item.popeye;
			if(item.solution) {
				const info = getPopeyeFEN(item.popeye);
				state.popeye.initFEN = info.fen;
				state.popeye.intInput = info.fromInput ? item.popeye : `fors ${info.fen}\n${item.popeye}`;
				state.popeye.intOutput = item.solution.replace(/\n/g, "<br>");
				state.popeye.output = state.popeye.intOutput;
			}
		}
		// Projects could contain lots of positions (e.g. from PGN files),
		// so scroll back to the board.
		document.body.scrollTo({ behavior: "smooth", top: 0 });
	}

	function open(target: EventTarget | null): void {
		const el = target as HTMLInputElement;
		const file = el.files?.[0];
		if(!file) return;
		el.value = "";
		Project.open(file);
	}

	function getFen(item: ProjectEntry): string {
		if(item.popeye?.includes("Forsyth")) return toNormalFEN(item.fen);
		return item.fen;
	}
</script>
