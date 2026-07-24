import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
  ScrollView,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import {Fonts} from '../../constants/fonts';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'HelpCenter'>;
};

const topics = [
  {
    icon: Images.profile,
    title: 'Account & Profile',
    subtitle: 'Manage your account, profile & settings',
  },
  {
    icon: Images.calender,
    title: 'Booking & session',
    subtitle: 'Question about Bookings, Rescheduling or cancellation',
  },
  {
    icon: Images.wallet2,
    title: 'Payments & wallet',
    subtitle: 'Payments issues, refunds and wallet related question',
  },
  {
    icon: Images.refferal,
    title: 'Referrals & Rewards',
    subtitle: 'Refer a friends, rewards and cashback related help',
  },
  {
    icon: Images.technical,
    title: 'Technical issues',
    subtitle: 'App issues, bugs or technical troubleshooting',
  },
];

const HelpCenterScreen = ({navigation}: Props) => {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support</Text>
        <View style={{width: wp(10)}} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroTitle}>
              We're here to{' '}
              <Text style={styles.heroTitleHighlight}>help you</Text>
            </Text>
            <Text style={styles.heroSubtitle}>
              Fast Responses. Real people.{'\n'}Anytime you need us.
            </Text>
          </View>
          <Image
            source={Images.headphone}
            style={styles.heroImage}
            resizeMode="contain"
          />
        </View>

        {/* Need Immediate Help Card */}
        <View style={styles.immediateHelpCard}>
          <View style={styles.immediateHelpLeft}>
            <Image source={Images.msg} style={styles.msgIcon} resizeMode="contain" />
            <View style={styles.immediateHelpText}>
              <Text style={styles.immediateHelpTitle}>Need Immediate help?</Text>
              <Text style={styles.immediateHelpSubtitle}>
                Chat With Our Support team{'\n'}and get quick solution
              </Text>
            </View>
          </View>
          <View style={styles.immediateHelpRight}>
            <TouchableOpacity style={styles.startChatBtn}>
              <Image source={Images.msg} style={styles.startChatIcon} resizeMode="contain" />
              <Text style={styles.startChatText}>Start chat</Text>
            </TouchableOpacity>
            <View style={styles.replyRow}>
              <View style={styles.greenDot} />
              <Text style={styles.replyText}>We Reply within minutes</Text>
            </View>
          </View>
        </View>

        {/* Popular Topics */}
        <Text style={styles.sectionTitle}>Popular Topics</Text>

        {topics.map((topic, index) => (
          <TouchableOpacity key={index} style={styles.topicItem}>
            <View style={styles.topicIconCircle}>
              <Image
                source={topic.icon}
                style={styles.topicIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.topicTextContainer}>
              <Text style={styles.topicTitle}>{topic.title}</Text>
              <Text style={styles.topicSubtitle}>{topic.subtitle}</Text>
            </View>
            <Image
              source={Images.right1}
              style={styles.topicArrow}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ))}

        {/* Bottom Help Bar */}
        <View style={styles.bottomBar}>
          <View style={styles.bottomBarLeft}>
            <Image source={Images.msg} style={styles.bottomBarIcon} resizeMode="contain" />
            <View>
              <Text style={styles.bottomBarTitle}>Need Immediate help?</Text>
              <Text style={styles.bottomBarSubtitle}>
                Chat With Our Support team{'\n'}and get quick solution
              </Text>
            </View>
          </View>
          <TouchableOpacity style={styles.submitTicketBtn}>
            <Image source={Images.msg} style={styles.submitTicketIcon} resizeMode="contain" />
            <Text style={styles.submitTicketText}>Submit Ticket</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default HelpCenterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingHorizontal: wp(4),
    paddingBottom: hp(1.5),
    backgroundColor: Colors.white,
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
  scrollContent: {
    paddingHorizontal: wp(5),
    paddingTop: hp(0),
    paddingBottom: hp(1),
  },

  // Hero
  heroSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(2.5),
  },
  heroTextContainer: {
    flex: 1,
  },
  heroTitle: {
    fontSize: fp(22),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.8),
  },
  heroTitleHighlight: {
    color: Colors.primary,
  },
  heroSubtitle: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    lineHeight: fp(18),
  },
  heroImage: {
    width: wp(28),
    height: wp(28),
  },

  // Immediate Help Card
  immediateHelpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    padding: wp(4),
    marginBottom: hp(3),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  immediateHelpLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  msgIcon: {
    width: wp(8),
    height: wp(8),
    marginRight: wp(2.5),
    tintColor: Colors.primary,
  },
  immediateHelpText: {
    flex: 1,
  },
  immediateHelpTitle: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
  },
  immediateHelpSubtitle: {
    fontSize: fp(9),
    color: Colors.textSecondary,
    lineHeight: fp(14),
  },
  immediateHelpRight: {
    alignItems: 'center',
  },
  startChatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: wp(2),
    marginBottom: hp(0.5),
  },
  startChatIcon: {
    width: wp(3.5),
    height: wp(3.5),
    tintColor: Colors.white,
    marginRight: wp(1.5),
  },
  startChatText: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greenDot: {
    width: wp(1.5),
    height: wp(1.5),
    borderRadius: wp(0.75),
    backgroundColor: '#22C55E',
    marginRight: wp(1),
  },
  replyText: {
    fontSize: fp(8),
    color: Colors.textSecondary,
  },

  // Popular Topics
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  topicIconCircle: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: '#F2FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  topicIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.primary,
  },
  topicTextContainer: {
    flex: 1,
  },
  topicTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
  },
  topicSubtitle: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    lineHeight: fp(16),
  },
  topicArrow: {
    width: wp(3),
    height: wp(3),
    tintColor: Colors.primary,
  },

  // Bottom Bar
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: wp(4),
    marginTop: hp(3),
  },
  bottomBarLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomBarIcon: {
    width: wp(8),
    height: wp(8),
    tintColor: Colors.primary,
    marginRight: wp(2.5),
  },
  bottomBarTitle: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  bottomBarSubtitle: {
    fontSize: fp(8),
    color: Colors.textSecondary,
    lineHeight: fp(12),
  },
  submitTicketBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.8),
    borderRadius: wp(2),
  },
  submitTicketIcon: {
    width: wp(3.5),
    height: wp(3.5),
    tintColor: Colors.primary,
    marginRight: wp(1.5),
  },
  submitTicketText: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: Colors.primary,
  },
});
