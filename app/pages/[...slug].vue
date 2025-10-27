<template>
	<div>
		<ContentRenderer v-if="page" :value="page" />
		<div v-else>Page not found</div>
	</div>
</template>

<script setup lang="ts">
const route = useRoute();
const { data: page } = await useAsyncData(`page-${route.path}`, () => {
	return queryCollection("content")
		.where("published", "=", true)
		.path(route.path)
		.first();
});
if (!page.value) {
	throw createError({
		statusCode: 404,
		statusMessage: "Page not found",
		fatal: true,
	});
}
useSeoMeta({
	title: page.value?.seo?.title || "Nuxt OG Image",
	description:
		page.value?.seo?.description ||
		"The quickest and easiest way to build Open Graph images for Nuxt.",
});
if (page.value.ogImage) {
	defineOgImage(page.value.ogImage);
}
</script>
