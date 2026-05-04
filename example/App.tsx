import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { EdgeLights } from 'edge-lights-react-native';

function ChatCard() {
  return (
    <View style={styles.pill}>
      <Text style={styles.placeholder}>Ask Anything...</Text>
      <View style={styles.toolbar}>
        <View style={styles.modelChip}>
          <Text style={styles.chipText}>Name/Model Name</Text>
        </View>
        <View style={styles.iconRow}>
          <Text style={styles.icon}>+</Text>
          <Text style={styles.icon}>☁︎</Text>
          <Text style={styles.icon}>🎙</Text>
          <View style={styles.send}>
            <Text style={styles.sendIcon}>↑</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edge Lights</Text>
      <Text style={styles.sub}>Animated multi-color border light for React Native</Text>

      <EdgeLights size="large" colorVariant="colorful" duration={1.96} strength={0.87} borderRadius={28}>
        <ChatCard />
      </EdgeLights>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 8,
  },
  heading: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '600',
  },
  sub: {
    color: '#6b6f7a',
    fontSize: 14,
    marginBottom: 36,
  },
  pill: {
    width: 620,
    minHeight: 150,
    borderRadius: 28,
    backgroundColor: '#0a0a0d',
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  placeholder: {
    color: '#5a5d66',
    fontSize: 22,
    fontWeight: '400',
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modelChip: {
    backgroundColor: '#1a1a20',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
  },
  chipText: {
    color: '#cfcfd6',
    fontSize: 14,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  icon: {
    color: '#cfcfd6',
    fontSize: 20,
  },
  send: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0e0e12',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#23232b',
  },
  sendIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
