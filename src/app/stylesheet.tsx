import { StyleSheet } from "react-native";

const NAVY = "#1E2A5E";
const CARD = "#1E2A5E";

export const styles = StyleSheet.create({
	screen: {
		flex: 1,
		height: "100%",
    backgroundColor: CARD,
		alignItems: "center",
		justifyContent: "center",
		padding: 20,
	},
	icon: {
		fontSize: 48,
		color: "#FFFFFF",
		marginBottom: 8,
	},
	time: {
		fontSize: 56,
		fontWeight: "700",
		color: "#FFFFFF",
		fontVariant: ["tabular-nums"],
		marginVertical: 16,
		letterSpacing: 1,
	},
	buttonRow: {
		flexDirection: "row",
		gap: 12,
		marginTop: 8,
		marginBottom: 16,
	},
	button: {
		paddingHorizontal: 20,
		paddingVertical: 12,
		borderRadius: 999,
		minWidth: 86,
		alignItems: "center",
	},
	startButton: { backgroundColor: "#22A06B" },
	pauseButton: { backgroundColor: "#2AA7E6" },
	resetButton: { backgroundColor: "#8A8F99" },
	pressed: { opacity: 0.75 },
	buttonText: {
		color: "#FFFFFF",
		fontWeight: "700",
		fontSize: 15,
	},
	lapButton: {
		paddingHorizontal: 22,
		paddingVertical: 10,
		borderRadius: 999,
		backgroundColor: "#3C4A8A",
		marginBottom: 12,
	},
	lapButtonDisabled: { opacity: 0.4 },
	lapButtonText: {
		color: "#FFFFFF",
		fontWeight: "600",
		fontSize: 14,
	},
	lapList: {
		width: "100%",
		maxHeight: 160,
		marginTop: 4,
	},
	lapRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingVertical: 4,
		paddingHorizontal: 12,
	},
	lapLabel: {
		color: "#C9CEE6",
		fontFamily: "Courier",
		fontSize: 14,
	},
	lapTime: {
		color: "#C9CEE6",
		fontFamily: "Courier",
		fontSize: 14,
		fontVariant: ["tabular-nums"],
	},
});
