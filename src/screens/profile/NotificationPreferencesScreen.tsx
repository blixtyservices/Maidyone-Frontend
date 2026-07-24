import React, {useState} from 'react';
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
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'NotificationPreferences'
  >;
};

const tabs = ['All', 'Booking', 'Cleaners', 'Offers', 'System'];

const notifications = [
  {
    id: '1',
    icon: Images.tick1,
    category: 'Booking',
    title: 'Your Session is confirmed!',
    subtitle: 'You have a call with Raj Thakur',
    details: 'Today at 7:00 PM',
    time: '2m ago',
  },
  {
    id: '2',
    icon: Images.refferal,
    category: 'System',
    title: 'Referral bonus unlocked!',
    subtitle: 'You earned ₹50 for inviting Aman Verma',
    details: '',
    time: '30m ago',
  },
  {
    id: '3',
    icon: Images.star3,
    category: 'Cleaners',
    title: 'New Mentor',
    subtitle: 'Ananya Sharma just joined as Business Mentor',
    details: '',
    time: '1h ago',
  },
  {
    id: '4',
    icon: Images.offer1,
    category: 'Offers',
    title: 'Special offer for you!',
    subtitle: 'Get 20% OFF on your next session. Limited Time only',
    details: '',
    time: '3h ago',
  },
  {
    id: '5',
    icon: Images.tick,
    category: 'Booking',
    title: 'Your Booking is confirmed!',
    subtitle: 'You have a call with Nitin Thakur',
    details: 'Today at 9:00 PM',
    time: '5h ago',
  },
];

const yesterdayNotifications = [
  {
    id: '6',
    icon: Images.schedule,
    category: 'Booking',
    title: 'Booking updated',
    subtitle: 'Your session with Raj Thakur has been rescheduled',
    details: 'Yes, 9:40 PM',
    time: '',
  },
  {
    id: '7',
    icon: Images.msg,
    category: 'System',
    title: 'New Update About your order',
    subtitle: 'Hey please send your feedback!',
    details: 'Yes, 6:45 PM',
    time: '',
  },
];

const settingsOptions = [
  {id: '1', title: 'Mark all as read'},
  {id: '2', title: 'Notification settings'},
  {id: '3', title: 'Clear all notifications'},
];

const NotificationPreferencesScreen = ({navigation}: Props) => {
  const [activeTab, setActiveTab] = useState('All');
  const [showSettings, setShowSettings] = useState(false);
  const [selectedSetting, setSelectedSetting] = useState<string | null>(null);

  const filteredNotifications = notifications.filter(
    item => activeTab === 'All' || item.category === activeTab,
  );

  const filteredYesterdayNotifications = yesterdayNotifications.filter(
    item => activeTab === 'All' || item.category === activeTab,
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notification Preferences</Text>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => setShowSettings(true)}>
          <Image source={Images.setting2} style={styles.icon} />
        </TouchableOpacity>
      </View>

      {showSettings && (
        <>
          <TouchableOpacity
            style={styles.settingsOverlay}
            onPress={() => setShowSettings(false)}
          />
          <View style={styles.settingsMenu}>
            {settingsOptions.map(option => (
              <TouchableOpacity
                key={option.id}
                style={styles.settingsOption}
                onPress={() => {
                  setSelectedSetting(option.title);
                  setShowSettings(false);
                }}>
                <Text style={styles.settingsOptionText}>{option.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.tabRow}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabItem,
                activeTab === tab && styles.tabItemActive,
              ]}
              onPress={() => setActiveTab(tab)}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Today</Text>

        {filteredNotifications.map(item => (
          <View key={item.id} style={styles.notificationCard}>
            <View style={styles.notificationIconWrapper}>
              <Image source={item.icon} style={styles.notificationIcon} />
            </View>
            <View style={styles.notificationTextContainer}>
              <Text style={styles.notificationTitle}>{item.title}</Text>
              <Text style={styles.notificationSubtitle}>{item.subtitle}</Text>
              {item.details ? (
                <Text style={styles.notificationDetails}>{item.details}</Text>
              ) : null}
            </View>
            <View style={styles.notificationRight}>
              <View style={styles.statusDot} />
              <Text style={styles.notificationTime}>{item.time}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Yesterday</Text>

        {filteredYesterdayNotifications.map(item => (
          <View key={item.id} style={styles.notificationCard}>
            <View style={styles.notificationIconWrapper}>
              <Image source={item.icon} style={styles.notificationIcon} />
            </View>
            <View style={styles.notificationTextContainer}>
              <Text style={styles.notificationTitle}>{item.title}</Text>
              <Text style={styles.notificationSubtitle}>{item.subtitle}</Text>
              <Text style={styles.notificationDetails}>{item.details}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NotificationPreferencesScreen;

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
    paddingBottom: hp(1.2),
    backgroundColor: Colors.white,
  },
  iconButton: {
    width: wp(12),
    height: wp(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: wp(10),
    height: wp(10),
  },
  icon: {
    width: wp(5.5),
    height: wp(5.5),
  },
  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  content: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(4),
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2),
    marginBottom: hp(2),
  },
  tabItem: {
    paddingVertical: hp(1.1),
    paddingHorizontal: wp(3),
    borderRadius: wp(10),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabItemActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    fontSize: fp(12),
    fontFamily: Fonts.Medium,
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.white,
  },
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    padding: wp(4),
    marginBottom: hp(1.25),
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  notificationIconWrapper: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(4),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(14,165,164,0.08)',
    marginRight: wp(3),
  },
  notificationIcon: {
    width: wp(6),
    height: wp(6),
  },
  notificationTextContainer: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.4),
  },
  notificationSubtitle: {
    fontSize: fp(12),
    color: Colors.textDark,
    marginBottom: hp(0.4),
  },
  notificationDetails: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    lineHeight: fp(16),
  },
  settingsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.2)',
    zIndex: 20,
  },
  settingsMenu: {
    position: 'absolute',
    right: wp(4),
    top:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(7)
        : hp(7),
    width: wp(52),
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    paddingVertical: hp(1),
    paddingHorizontal: wp(2),
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
    zIndex: 30,
  },
  settingsOption: {
    paddingVertical: hp(1.25),
    paddingHorizontal: wp(3),
  },
  settingsOptionText: {
    fontSize: fp(13),
    color: Colors.textDark,
    fontFamily: Fonts.Medium,
  },
  notificationRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: hp(0.5),
  },
  statusDot: {
    width: wp(2.5),
    height: wp(2.5),
    borderRadius: wp(1.25),
    backgroundColor: Colors.primary,
    marginBottom: hp(1),
  },
  notificationTime: {
    fontSize: fp(10),
    color: Colors.textSecondary,
  },
});
