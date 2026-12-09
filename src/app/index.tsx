import { formatTime } from "@/utils";
import { useEffect, useRef, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { Button } from "../components/Button";
import { styles } from "./stylesheet";

type Lap = { index: number; time: number };

export default function Index() {
	const [elapsed, setElapsed] = useState(0);
	const [running, setRunning] = useState(false);
	const [laps, setLaps] = useState<Lap[]>([]);
	const startRef = useRef(0);
	const baseRef = useRef(0);
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

	useEffect(() => {
		if (running) {
			startRef.current = Date.now();
			intervalRef.current = setInterval(() => {
				setElapsed(baseRef.current + (Date.now() - startRef.current));
			}, 16);
		}
		return () => {
			if (intervalRef.current) {
				clearInterval(intervalRef.current);
				intervalRef.current = null;
			}
		};
	}, [running]);

	const handleStart = () => {
		if (!running) setRunning(true);
	};

	const handlePause = () => {
		if (running) {
			baseRef.current = baseRef.current + (Date.now() - startRef.current);
			setElapsed(baseRef.current);
			setRunning(false);
		}
	};

	const handleReset = () => {
		setRunning(false);
		baseRef.current = 0;
		setElapsed(0);
		setLaps([]);
	};

	const handleLap = () => {
		setLaps((prev) => [...prev, { index: prev.length + 1, time: elapsed }]);
	};

	return (
		<View style={styles.screen}>
			<Text style={styles.icon}>⏱</Text>
			<Text style={styles.time}>{formatTime(elapsed)}</Text>

			<View style={styles.buttonRow}>
				<Button title='Start' onPress={handleStart} disabled={running} />
				<Button title='Pause' onPress={handlePause} disabled={!running} />
				<Button title='Reset' onPress={handleReset} />
			</View>

			<Button title='Lap' onPress={handleLap} disabled={!running} />

			{laps.length > 0 && (
				<ScrollView style={styles.lapList}>
					{laps.map((lap) => (
						<View key={lap.index} style={styles.lapRow}>
							<Text style={styles.lapLabel}>Lap {lap.index}</Text>
							<Text style={styles.lapTime}>{formatTime(lap.time)}</Text>
						</View>
					))}
				</ScrollView>
			)}
		</View>
	);
}
