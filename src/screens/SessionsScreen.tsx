import { useCallback, useMemo } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import FilterChip from '@/components/FilterChip';
import SessionCard from '@/components/SessionCard';
import StatusView from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { colors } from '@/theme';
import { filterSessions, type CategoryFilter } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';

const categories: CategoryFilter[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];

export default function SessionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { sessions, isLoading, isError, refetch, isRefetching } = useSessions();
  const { bookings } = useBookings();
  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clear = useFilterStore((state) => state.clear);

  const bookedSessions = useMemo(
    () => bookings.map((booking) => booking.session).filter((session): session is NonNullable<typeof session> => session !== null),
    [bookings]
  );
  const visible = useMemo(() => filterSessions(sessions, query, category), [sessions, query, category]);
  const conflictIds = useMemo(() => new Set(
    visible.filter((item) => hasConflict(item, bookedSessions)).map((item) => item.id)
  ), [visible, bookedSessions]);
  const openSession = useCallback((sessionId: number) => {
    navigation.navigate('SessionDetails', { sessionId });
  }, [navigation]);
  const renderItem = useCallback(({ item }: { item: (typeof visible)[number] }) => (
    <SessionCard
      session={item}
      booked={false}
      conflict={conflictIds.has(item.id)}
      onPress={() => openSession(item.id)}
    />
  ), [conflictIds, openSession]);
  const clearFilters = useCallback(() => clear(), [clear]);
  const refresh = useCallback(() => { void refetch(); }, [refetch]);

  if (isLoading) return <StatusView message="Loading sessions..." />;

  if (isError && sessions.length === 0) {
    return (
      <StatusView
        message="Unable to load sessions. Please check your connection and try again."
        onRetry={refresh}
      />
    );
  }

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
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled" contentContainerStyle={styles.chips}>
          {categories.map((c) => (
            <FilterChip key={c} label={c} selected={c === category}
              onPress={() => setCategory(c)} />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.count}>Sessions: {visible.length} of {sessions.length}</Text>
            <Pressable onPress={clearFilters} style={({ pressed }) => [styles.clear, pressed && styles.pressed]}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            {sessions.length === 0 ? 'No sessions available yet.' : 'No sessions match your search.'}
          </Text>
        }
        refreshing={isRefetching}
        onRefresh={refresh}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  search: {
    margin: 16, marginBottom: 10, padding: 12, borderRadius: 10,
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, color: colors.text,
  },
  chips: { paddingHorizontal: 16, gap: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  count: { margin: 16, marginBottom: 10, color: colors.muted },
  clear: { paddingHorizontal: 16, paddingVertical: 10 },
  clearText: { color: colors.blue, fontWeight: '600' },
  pressed: { opacity: 0.7 },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});
