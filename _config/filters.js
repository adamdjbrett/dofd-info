export default function(eleventyConfig) {
	eleventyConfig.addFilter("htmlDateString", date => date.toISOString().slice(0, 10));
}
