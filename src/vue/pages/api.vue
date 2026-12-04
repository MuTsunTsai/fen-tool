<template>
	<section :class="{ show: state.tab == 5 }">
		<div class="mb-2 btn-gap">
			<CopyButton :factory="API.copyBase64" class="btn-secondary" :disabled="local">
				{{ $t("api.copyBase64") }}
			</CopyButton>
			<CopyButton :factory="API.copyBase64Img" class="btn-secondary" :disabled="local">
				{{ $t("api.copyBase64Img") }}
			</CopyButton>
		</div>
		<h6>{{ $t("api.embed") }}</h6>
		<div class="mb-2 btn-gap">
			<CopyButton :factory="API.copyEmbed" class="btn-secondary">
				{{ $t("api.copyEmbed") }}
			</CopyButton>
			<CopyButton :factory="API.copyEmbedUrl" class="btn-secondary">
				{{ $t("api.copyEmbedUrl") }}
			</CopyButton>
		</div>
		<h6>{{ $t("api.sdk") }}</h6>
		<div class="btn-gap">
			<CopyButton :factory="API.copySDK" class="btn-secondary">
				{{ $t("api.copySDK") }}
			</CopyButton>
			<CopyButton :factory="API.copyImg" class="btn-secondary">
				{{ $t("api.copyImg") }}
			</CopyButton>
		</div>
	</section>
</template>

<script setup lang="ts">
	import { state } from "app/store";
	import { API } from "app/tools/api";
	import CopyButton from "@/components/copyButton.vue";

	const local = !location.protocol.startsWith("http");
</script>
