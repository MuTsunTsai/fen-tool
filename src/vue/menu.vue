<template>
	<div class="mb-3 nav-container" :class="{ 'mt-n3': hideTemplate() }">
		<ul class="nav nav-tabs pe-1" style="flex-wrap: nowrap;">
			<MenuTab :index="0" icon="fa-solid fa-pen-to-square" :title="$t('menu.edit')">{{ $t("menu.edit") }}</MenuTab>
			<MenuTab :index="8" icon="fa-solid fa-chess-board" :title="$t('menu.project')">{{ $t("menu.project") }}</MenuTab>
			<MenuTab :index="1" icon="fa-solid fa-gear" :title="$t('menu.options')">{{ $t("menu.options") }}</MenuTab>
			<MenuTab :index="7" icon="fa-solid fa-calculator" :title="$t('menu.compute')">{{ $t("menu.compute") }}</MenuTab>
			<MenuTab :index="6" icon="fa-solid fa-gamepad" :title="$t('menu.play')">{{ $t("menu.play") }}</MenuTab>
			<MenuTab :index="2" icon="fa-solid fa-database" :title="$t('menu.database')">{{ $t("menu.db") }}</MenuTab>
			<MenuTab
				v-if="status.envReady && env.isTaiwan"
				:index="4"
				icon="fa-solid fa-terminal"
				title="BBS"
			>
				BBS
			</MenuTab>
			<MenuTab :index="5" icon="fa-solid fa-share-from-square" :title="$t('menu.api')">{{ $t("menu.api") }}</MenuTab>
		</ul>
	</div>
</template>

<script setup lang="ts">
	import { status, hideTemplate } from "app/store";
	import { env } from "app/meta/env";
	import MenuTab from "@/components/menuTab.vue";
</script>
