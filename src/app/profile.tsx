import { View, Text, StyleSheet, Pressable, Image, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 60) / 2; // 20 padding each side, 20 gap between columns

const PICS_LEFT = [
  { id: '1', uri: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80', height: 200 },
  { id: '2', uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80', height: 250 },
];
const PICS_RIGHT = [
  { id: '3', uri: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80', height: 250 },
  { id: '4', uri: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80', height: 200 },
];

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => router.back()}>
          <Feather name="chevron-left" size={24} color={COLORS.text} />
        </Pressable>
        <Text style={styles.headerTitle}>User Profile</Text>
        <Pressable style={styles.iconButton}>
          <Feather name="more-horizontal" size={24} color={COLORS.text} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=47' }} style={styles.avatar} />
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>Rita Gomaz</Text>
            <MaterialIcons name="verified" size={16} color={COLORS.primary} style={{ marginLeft: 4 }} />
          </View>
          <Text style={styles.handle}>@emmawed</Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>498</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>45.5k</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>1.5M</Text>
              <Text style={styles.statLabel}>Likes</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <Pressable style={[styles.actionButton, styles.followButton]}>
              <Text style={styles.actionButtonText}>Follow</Text>
            </Pressable>
            <Pressable style={[styles.actionButton, styles.messageButton]}>
              <Text style={styles.actionButtonText}>Message</Text>
            </Pressable>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={[styles.tab, styles.activeTab]}>
              <Text style={[styles.tabText, styles.activeTabText]}>Post</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabText}>Tags</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabText}>Private</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabText}>Save</Text>
            </View>
            <View style={styles.tab}>
              <Text style={styles.tabText}>Podcasts</Text>
            </View>
          </ScrollView>
        </View>

        {/* Masonry Grid */}
        <View style={styles.gridContainer}>
          <View style={styles.column}>
            {PICS_LEFT.map((pic) => (
              <Image
                key={pic.id}
                source={{ uri: pic.uri }}
                style={[styles.gridImage, { height: pic.height }]}
              />
            ))}
          </View>
          <View style={styles.column}>
            {PICS_RIGHT.map((pic) => (
              <Image
                key={pic.id}
                source={{ uri: pic.uri }}
                style={[styles.gridImage, { height: pic.height }]}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  profileInfo: {
    alignItems: 'center',
    paddingTop: 10,
  },
  avatarContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: COLORS.primary,
    padding: 3,
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  handle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '75%',
    marginBottom: 25,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginBottom: 30,
  },
  actionButton: {
    width: 140,
    paddingVertical: 14,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  followButton: {
    backgroundColor: COLORS.surface,
  },
  messageButton: {
    backgroundColor: COLORS.surface,
  },
  actionButtonText: {
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 14,
  },
  tabsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    marginRight: 25,
    paddingBottom: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.text,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.text,
  },
  gridContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  column: {
    width: COLUMN_WIDTH,
    flexDirection: 'column',
    gap: 20,
  },
  gridImage: {
    width: '100%',
    borderRadius: 15,
  }
});
