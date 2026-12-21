export default function(data) {
	if (data.draft !== undefined && typeof data.draft !== "boolean") {
		throw new TypeError("draft must be a boolean");
	}
}
