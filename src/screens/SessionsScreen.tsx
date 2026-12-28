import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import FilterChip from '@/components/FilterChip';
import SessionCard from '@/components/SessionCard';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/theme';
import { filterSessions, type CategoryFilter } from '@/utils/filterSessions';

const categories: CategoryFilter[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];

export default function SessionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { sessions } = useSessions();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [refreshing, setRefreshing] = useState(false);
  const visible = filterSessions(sessions, query, category);

  // The data is local for now, so this only shows the spinner briefly.
  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  // Search and chips sit outside the header prop so the keyboard stays open.
  return (
    <View style={styles.screen}>
      <TextInput style={styles.search} value={query} onChangeText={setQuery}
        placeholder="Search subject or tutor" placeholderTextColor={colors.muted} />
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled" contentContainerStyle={styles.chips}>
          {categories.map((c) => (
            <FilterChip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={visible}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <SessionCard session={item} booked={false}
            onPress={() => navigation.navigate('SessionDetails', { sessionId: item.id })} />
        )}
        ListHeaderComponent={<Text style={styles.count}>Sessions: {visible.length} of {sessions.length}</Text>}
        ListEmptyComponent={<Text style={styles.empty}>No sessions match your search.</Text>}
        refreshing={refreshing}
        onRefresh={refresh}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  search: {
    margin: 16, marginBottom: 10, padding: 12, borderRadius: 10, borderWidth: 1,
    borderColor: colors.border, backgroundColor: colors.card, color: colors.text,
  },
  chips: { paddingHorizontal: 16, gap: 8 },
  count: { margin: 16, marginBottom: 10, color: colors.muted },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});
