import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import FilterChip from '@/components/FilterChip';
import SessionCard from '@/components/SessionCard';
import StatusView from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { colors } from '@/theme';
import { filterSessions, type CategoryFilter } from '@/utils/filterSessions';

const categories: CategoryFilter[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];

export default function SessionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { sessions, isLoading, isError, refetch, isRefetching } = useSessions();
  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clear = useFilterStore((state) => state.clear);
  const visible = filterSessions(sessions, query, category);

  if (isLoading) {
    return <StatusView message="Loading sessions..." />;
  }

  if (isError && sessions.length === 0) {
    return (
      <StatusView
        message="Unable to load sessions. Please check your connection and try again."
        onRetry={() => refetch()}
      />
    );
  }

  // Search and chips sit outside the header prop so the keyboard stays open.
  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        placeholder="Search subject or tutor"
        placeholderTextColor={colors.muted}
      />
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.chips}
        >
          {categories.map((c) => (
            <FilterChip
              key={c}
              label={c}
              selected={c === category}
              onPress={() => setCategory(c)}
            />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={false}
            onPress={() => navigation.navigate('SessionDetails', { sessionId: item.id })}
          />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.count}>Sessions: {visible.length} of {sessions.length}</Text>
            <Pressable
              onPress={clear}
              style={({ pressed }) => [styles.clear, pressed && styles.pressed]}
            >
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            {sessions.length === 0
              ? 'No sessions available yet.'
              : 'No sessions match your search.'}
          </Text>
        }
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  search: {
    margin: 16,
    marginBottom: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    color: colors.text,
  },
  chips: { paddingHorizontal: 16, gap: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  count: { margin: 16, marginBottom: 10, color: colors.muted },
  clear: { paddingHorizontal: 16, paddingVertical: 10 },
  clearText: { color: colors.blue, fontWeight: '600' },
  pressed: { opacity: 0.7 },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});
