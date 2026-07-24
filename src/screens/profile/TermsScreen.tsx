// TermsScreen.tsx

import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
  ScrollView,
  Image,
  Alert,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

import {wp, hp, fp} from '../../constants/responsive';
import {Colors} from '../../constants/colors';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import {Fonts} from '../../constants/fonts';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'TermsScreen'>;
};

const TermsScreen = ({navigation}: Props) => {
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const {layoutMeasurement, contentOffset, contentSize} = event.nativeEvent;

    const paddingToBottom = 20;

    const isBottomReached =
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom;

    if (isBottomReached) {
      setHasScrolledToBottom(true);
    }
  };

  const handleAgree = () => {
    if (!hasScrolledToBottom) {
      return;
    }

    Alert.alert(
      'Agreement',
      'Do you agree to the Terms & Conditions?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Agree',
          onPress: () => {
            Alert.alert('Success', 'You have agreed to the Terms & Conditions');
            navigation.goBack();
          },
        },
      ],
      {cancelable: false},
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F6" />

      {/* Background Circles */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />
      <View style={styles.circle3} />
      <View style={styles.circle4} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Terms & Conditions</Text>

        <View style={{width: wp(10)}} />
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.title}>
          Terms and Conditions – Maidyone Networking Rooms
        </Text>

        <ScrollView
          style={styles.scroll}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}>
          <Text style={styles.text}>
            By joining or creating a networking room on Adysme, you agree to
            follow the terms and conditions outlined below. These rules are
            designed to maintain a safe, professional, and productive
            environment for all founders and entrepreneurs using the platform.
            {'\n\n'}
            1. Purpose of the Rooms{'\n'}
            Adysme networking rooms are created to allow founders,
            entrepreneurs, and startup enthusiasts to connect with other
            founders, share their business experiences, discuss ideas, find
            potential co-founders, and build meaningful professional
            connections.
            {'\n\n'}
            2. Code of Conduct{'\n'}
            All members must behave professionally and respectfully. Harassment,
            spam, self-promotion without context, offensive language, or any
            form of discrimination will not be tolerated and may result in
            immediate removal from the room and platform.
            {'\n\n'}
            3. Room Creation Guidelines{'\n'}
            When creating a room, founders must provide accurate information
            about the room's purpose. Rooms should be created for genuine
            networking and business discussions. Adysme reserves the right to
            remove rooms that violate these guidelines.
            {'\n\n'}
            4. Privacy and Data{'\n'}
            Your conversations in networking rooms are visible to other members.
            Do not share sensitive personal or financial information. Adysme is
            not responsible for any information you choose to share in these
            rooms.
            {'\n\n'}
            5. Moderation{'\n'}
            Adysme reserves the right to moderate rooms, remove inappropriate
            content, and suspend or ban users who violate these terms. Room
            creators may also moderate their own rooms.
            {'\n\n'}
            6. Intellectual Property{'\n'}
            All content shared in rooms remains the property of the respective
            owners. By sharing content, you grant other room members the right
            to view and discuss that content within the context of the
            networking room.
            {'\n\n'}
            7. Limitation of Liability{'\n'}
            Adysme is not liable for any decisions made, partnerships formed, or
            outcomes resulting from interactions in networking rooms. Users are
            encouraged to perform their own due diligence.
            {'\n\n'}
            8. Changes to Terms{'\n'}
            Adysme may update these terms from time to time. Continued use of
            the platform constitutes acceptance of the updated terms.
            {'\n\n'}
            9. Termination{'\n'}
            Adysme reserves the right to terminate or suspend access to our
            service immediately, without prior notice or liability, for any
            reason whatsoever, including without limitation if you breach the
            Terms.
            {'\n\n'}
            10. Contact Information{'\n'}
            If you have any questions about these Terms, please contact us at
            support@adysme.com.
          </Text>
        </ScrollView>

        {/* Button */}
        <TouchableOpacity
          style={[styles.btn, hasScrolledToBottom && styles.btnActive]}
          onPress={handleAgree}
          activeOpacity={0.8}
          disabled={!hasScrolledToBottom}>
          <Text
            style={[
              styles.btnText,
              hasScrolledToBottom && styles.btnTextActive,
            ]}>
            AGREE
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TermsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingHorizontal: wp(4),
    paddingBottom: hp(1.5),
    zIndex: 10,
  },

  backIcon: {
    width: wp(10),
    height: wp(10),
  },

  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },

  card: {
    flex: 1,
    marginHorizontal: wp(4),
    marginTop: hp(15),
    marginBottom: hp(3),
    backgroundColor: '#fff',
    borderRadius: wp(5),
    padding: wp(5),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    zIndex: 5,
  },

  title: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    marginBottom: hp(1.5),
    color: Colors.textDark,
    lineHeight: hp(2.2),
  },

  scroll: {
    maxHeight: hp(50),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    padding: wp(3),
    marginBottom: hp(2),
    backgroundColor: '#F9FAFB',
  },

  text: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    lineHeight: hp(2),
  },

  btn: {
    borderWidth: 2,
    borderColor: '#1496A3',
    borderRadius: wp(10),
    paddingVertical: hp(1.5),
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  btnActive: {
    backgroundColor: '#1496A3',
  },

  btnText: {
    color: '#1496A3',
    fontFamily: Fonts.Bold,
    letterSpacing: 1,
    fontSize: fp(14),
  },

  btnTextActive: {
    color: '#FFFFFF',
  },

  // Background circles
  circle1: {
    position: 'absolute',
    width: wp(60),
    height: wp(60),
    borderRadius: wp(30),
    backgroundColor: 'rgba(20,150,163,0.1)',
    top: -hp(5),
    right: -wp(5),
    zIndex: 1,
  },

  circle2: {
    position: 'absolute',
    width: wp(45),
    height: wp(45),
    borderRadius: wp(22.5),
    backgroundColor: 'rgba(20,150,163,0.15)',
    top: hp(15),
    right: -wp(10),
    zIndex: 1,
  },

  circle3: {
    position: 'absolute',
    width: wp(35),
    height: wp(35),
    borderRadius: wp(17.5),
    backgroundColor: '#1497a368',
    top: hp(5),
    right: -wp(15),
    zIndex: 1,
  },

  circle4: {
    position: 'absolute',
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: 'rgba(20,150,163,0.25)',
    top: hp(1.5),
    right: wp(2),
    zIndex: 1,
  },
});
