import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

type Variant = "start" | "pause" | "reset" | "lap";

export const Button = ({
	title,
	onPress,
	disabled = false,
	variant,
}: {
	title: string;
	onPress: () => void;
	disabled?: boolean;
	variant?: Variant;
}) => {
	const resolved: Variant = variant ?? (title.toLowerCase() as Variant);
	const variantStyle = variantStyles[resolved] ?? variantStyles.reset;

	return (
		<Pressable
			onPress={onPress}
			disabled={disabled}
			style={({ pressed }) => [
				styles.button,
				variantStyle,
				pressed && !disabled ? styles.buttonPressed : null,
				disabled ? styles.buttonDisabled : null,
			]}
		>
			<Text style={styles.buttonText}>{title}</Text>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	button: {
		paddingVertical: 12,
		paddingHorizontal: 24,
		borderRadius: 999,
		marginHorizontal: 6,
		minWidth: 96,
		alignItems: "center",
		justifyContent: "center",
	},
	buttonPressed: {
		opacity: 0.8,
	},
	buttonDisabled: {
		opacity: 0.5,
	},
	buttonText: {
		color: "#FFFFFF",
		fontSize: 15,
		fontWeight: "700",
		textAlign: "center",
	},
});

const variantStyles: Record<Variant, ViewStyle> = {
	start: { backgroundColor: "#22A06B" },
	pause: { backgroundColor: "#2AA7E6" },
	reset: { backgroundColor: "#8A8F99" },
	lap: { backgroundColor: "#3C4A8A" },
};
