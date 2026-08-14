import { View, Text, StyleSheet, Pressable, Image, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { COLORS } from '../theme/colors';

import { DimensionValue } from 'react-native';

type Avatar = {
  id: number;
  uri: string;
  size: number;
  top: DimensionValue;
  left?: DimensionValue;
  right?: DimensionValue;
};

const AVATARS: Avatar[] = [
  { id: 1, uri: 'https://i.pravatar.cc/150?img=11', size: 60, top: '10%', left: '15%' },
  { id: 2, uri: 'https://i.pravatar.cc/150?img=12', size: 70, top: '15%', right: '5%' },
  { id: 3, uri: 'https://i.pravatar.cc/150?img=33', size: 130, top: '25%', left: '28%' },
  { id: 4, uri: 'https://i.pravatar.cc/150?img=14', size: 75, top: '45%', left: '8%' },
  { id: 5, uri: 'https://i.pravatar.cc/150?img=5', size: 90, top: '48%', right: '8%' },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  return (
    <View style={styles.container}>
      {/* Background Glow */}
      <View style={styles.glowContainer}>
        <LinearGradient
          colors={['rgba(74, 222, 128, 0.15)', 'transparent']}
          style={styles.glow}
        />
      </View>

      <SafeAreaView style={styles.safeArea}>
        {/* Avatars Section */}
        <View style={styles.avatarsContainer}>
          {AVATARS.map((avatar) => (
            <Image
              key={avatar.id}
              source={{ uri: avatar.uri }}
              style={[
                styles.avatar,
                {
                  width: avatar.size,
                  height: avatar.size,
                  borderRadius: avatar.size / 2,
                  top: avatar.top,
                  left: avatar.left,
                  right: avatar.right,
                },
              ]}
            />
          ))}
          {/* Small decorative dots */}
          <View style={[styles.dot, { top: '12%', left: '25%', backgroundColor: '#4ADE80' }]} />
          <View style={[styles.dot, { top: '25%', right: '25%', backgroundColor: '#FCD34D' }]} />
          <View style={[styles.dot, { top: '40%', left: '20%', backgroundColor: '#A78BFA' }]} />
          <View style={[styles.dot, { top: '55%', right: '35%', backgroundColor: '#4ADE80' }]} />
        </View>

        {/* Text Section */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Make Friends{'\n'}around the World</Text>
          <Text style={styles.subtitle}>
            Make friends around the world and discover new cultures, ideas, and smiles—no matter the distance.
          </Text>
        </View>

        {/* Button Section */}
        <View style={styles.footerContainer}>
          <Pressable style={styles.button} onPress={() => router.push('/home')}>
            <View style={styles.iconCircle}>
              <FontAwesome5 name="heart" size={16} color={COLORS.background} solid />
            </View>
            <Text style={styles.buttonText}>Get Started</Text>
            <View style={styles.arrows}>
              <MaterialIcons name="keyboard-arrow-right" size={20} color="#666" style={{ marginLeft: -8 }} />
              <MaterialIcons name="keyboard-arrow-right" size={20} color="#999" style={{ marginLeft: -12 }} />
              <MaterialIcons name="keyboard-arrow-right" size={20} color="#CCC" style={{ marginLeft: -12 }} />
            </View>
          </Pressable>

          <Pressable style={styles.signInContainer}>
            <Text style={styles.signInText}>Already have an account? </Text>
            <Text style={styles.signInLink}>Sign in</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  glowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
    overflow: 'hidden',
  },
  glow: {
    flex: 1,
    borderBottomLeftRadius: 300,
    borderBottomRightRadius: 300,
    transform: [{ scaleX: 1.5 }],
  },
  safeArea: {
    flex: 1,
  },
  avatarsContainer: {
    flex: 0.55,
    position: 'relative',
    width: '100%',
  },
  avatar: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  dot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.8,
  },
  textContainer: {
    flex: 0.25,
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  footerContainer: {
    flex: 0.2,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 30,
    padding: 8,
    paddingRight: 24,
    width: '100%',
    maxWidth: 320,
    marginBottom: 30,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  arrows: {
    flexDirection: 'row',
  },
  signInContainer: {
    flexDirection: 'row',
  },
  signInText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  signInLink: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
  }
});
