import { View, Text, StyleSheet, Pressable, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';

const STORIES = [
  { id: '1', name: 'Esther', uri: 'https://i.pravatar.cc/150?img=1' },
  { id: '2', name: 'Robert', uri: 'https://i.pravatar.cc/150?img=2' },
  { id: '3', name: 'Leslie', uri: 'https://i.pravatar.cc/150?img=3' },
  { id: '4', name: 'Bruce', uri: 'https://i.pravatar.cc/150?img=4' },
];

const POSTS = [
  {
    id: '1',
    user: { name: 'Esther', uri: 'https://i.pravatar.cc/150?img=1', time: '8 min ago' },
    image: 'https://images.unsplash.com/photo-1616091093714-c64882e9ab55?auto=format&fit=crop&w=800&q=80',
    likes: '34384',
    shares: '3294',
  },
  {
    id: '2',
    user: { name: 'Mrs Smith', uri: 'https://i.pravatar.cc/150?img=5', time: '3 min ago' },
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    likes: '12400',
    shares: '1200',
  }
];

export default function HomeScreen() {
  const router = useRouter();

  const renderPost = ({ item }: { item: any }) => (
    <View style={styles.postCard}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <Image source={{ uri: item.user.uri }} style={styles.postUserAvatar} />
        <View style={styles.postUserInfo}>
          <Text style={styles.postUserName}>{item.user.name}</Text>
          <Text style={styles.postUserTime}>{item.user.time}</Text>
        </View>
        <Feather name="more-vertical" size={20} color={COLORS.textSecondary} />
      </View>

      {/* Post Image */}
      <Image source={{ uri: item.image }} style={styles.postImage} />

      {/* Post Stats */}
      <View style={styles.postStats}>
        <Text style={styles.postStatText}>You & other {item.likes} Likes</Text>
        <Text style={styles.postStatText}>{item.shares} Share</Text>
      </View>

      {/* Post Actions */}
      <View style={styles.postActions}>
        <View style={styles.postActionGroup}>
          <View style={[styles.actionIcon, { backgroundColor: '#FF4B4B20' }]}>
            <FontAwesome5 name="heart" size={16} color="#FF4B4B" solid />
          </View>
          <View style={styles.actionIcon}>
            <FontAwesome5 name="comment" size={16} color={COLORS.textSecondary} />
          </View>
          <View style={styles.actionIcon}>
            <FontAwesome5 name="share" size={16} color={COLORS.textSecondary} />
          </View>
        </View>
        <View style={[styles.actionIcon, { backgroundColor: COLORS.text }]}>
          <FontAwesome5 name="bookmark" size={16} color={COLORS.background} solid />
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerProfile} onPress={() => router.push('/profile')}>
          <Image source={{ uri: 'https://i.pravatar.cc/150?img=47' }} style={styles.headerAvatar} />
          <View style={styles.headerText}>
            <Text style={styles.greeting}>Hey</Text>
            <Text style={styles.userName}>Rita Gomaz</Text>
          </View>
        </Pressable>
        <View style={styles.headerIcons}>
          <View style={styles.iconButton}>
            <Feather name="search" size={20} color={COLORS.text} />
          </View>
          <View style={styles.iconButton}>
            <View style={styles.notificationBadge} />
            <Feather name="bell" size={20} color={COLORS.text} />
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stories */}
        <View style={styles.storiesSection}>
          <Text style={styles.sectionTitle}>Stories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesList}>
            <View style={styles.storyItem}>
              <View style={styles.addStoryContainer}>
                <Feather name="plus" size={24} color={COLORS.textSecondary} />
              </View>
              <Text style={styles.storyName}>Add Story</Text>
            </View>
            {STORIES.map((story) => (
              <View key={story.id} style={styles.storyItem}>
                <View style={styles.storyAvatarContainer}>
                  <Image source={{ uri: story.uri }} style={styles.storyAvatar} />
                </View>
                <Text style={styles.storyName}>{story.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Feed */}
        <View style={styles.feedSection}>
          {POSTS.map(post => (
            <View key={post.id}>
              {renderPost({ item: post })}
            </View>
          ))}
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
  headerProfile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  headerText: {
    justifyContent: 'center',
  },
  greeting: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  userName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4B4B',
    zIndex: 1,
  },
  storiesSection: {
    paddingVertical: 10,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  storiesList: {
    paddingHorizontal: 20,
    paddingRight: 40, // extra padding at end
  },
  storyItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  addStoryContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  storyAvatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  storyAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  storyName: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  feedSection: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  postCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  postUserAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  postUserInfo: {
    flex: 1,
  },
  postUserName: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 2,
  },
  postUserTime: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  postImage: {
    width: '100%',
    height: 250,
    borderRadius: 15,
    marginBottom: 15,
  },
  postStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  postStatText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  postActionGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
