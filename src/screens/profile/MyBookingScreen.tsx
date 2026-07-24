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
  navigation: NativeStackNavigationProp<RootStackParamList, 'MyBooking'>;
};

const tabs = ['All Orders', 'Upcoming', 'Completed', 'Cancelled'];

const bookings = [
  {
    id: '1',
    icon: Images.bed,
    title: 'Bedroom cleaning',
    date: '10 Jan 2025',
    time: '11:00 AM',
    location: '123 Main Street, Apt 48, New York',
    duration: '95 mins',
    cleanerName: 'Simran Ravest',
    cleanerImage: Images.user2,
    price: '₹446',
    status: 'Completed',
    statusIcon: Images.completed,
  },
  {
    id: '2',
    icon: Images.toilet,
    title: 'Bathroom cleaning',
    date: '9 Jan 2025',
    time: '10:00 AM',
    location: '123 Main Street, Apt 48, New York',
    duration: '45 mins',
    cleanerName: 'Amna Sara',
    cleanerImage: Images.user2,
    price: '₹299',
    status: 'Completed',
    statusIcon: Images.completed,
  },
  {
    id: '3',
    icon: Images.window,
    title: 'Window cleaning',
    date: '13 Aug 2026',
    time: '11:00 AM',
    location: '123 Main Street, Apt 48, New York',
    duration: '15 mins',
    cleanerName: 'Anita shrivastav',
    cleanerImage: Images.user2,
    price: '₹146',
    status: 'Upcoming',
    statusIcon: null,
  },
  {
    id: '4',
    icon: Images.bed,
    title: 'Sofa cleaning',
    date: '4 May 2026',
    time: '11:00 AM',
    location: '123 Main Street, Apt 48, New York',
    duration: '40 mins',
    cleanerName: 'Kundal arora',
    cleanerImage: Images.user2,
    price: '₹275',
    status: 'Cancelled',
    statusIcon: Images.canceled,
  },
];

const MyBookingScreen = ({navigation}: Props) => {
  const [activeTab, setActiveTab] = useState('All Orders');

  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 'All Orders') return true;
    return booking.status === activeTab;
  });

  const getStatusColor = (status: string) => {
    if (status === 'Completed') return '#22C55E';
    if (status === 'Upcoming') return Colors.primary;
    if (status === 'Cancelled') return '#EF4444';
    return Colors.primary;
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>My Orders</Text>
          <Text style={styles.headerSubtitle}>Track Manage & Record Your Bookings</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('HelpCenter')}>
          <Image source={Images.help1} style={styles.helpIcon} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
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

        {filteredBookings.map(booking => (
          <View key={booking.id} style={styles.bookingCard}>
            <View style={styles.cardHeader}>
              <TouchableOpacity style={styles.serviceIconWrapper} onPress={() => navigation.navigate('ServiceDetail')}>
                <Image source={booking.icon} style={styles.serviceIcon} />
              </TouchableOpacity>

              <View style={styles.serviceInfo}>
                <Text style={styles.serviceTitle}>{booking.title}</Text>
                <View style={styles.dateTimeRow}>
                  <Image source={Images.calender} style={styles.dateTimeIcon} />
                  <Text style={styles.dateTime}>{booking.date}</Text>
                  <Text style={styles.dotSeparator}> • </Text>
                  <Image source={Images.clock} style={styles.dateTimeIcon} />
                  <Text style={styles.dateTime}>{booking.time}</Text>
                </View>
                <View style={styles.locationRow}>
                  <Image source={Images.address1} style={styles.locationIcon} />
                  <Text style={styles.locationText} numberOfLines={1}>
                    {booking.location}
                  </Text>
                </View>
              </View>

              <View style={styles.cardRightSection}>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      borderColor:
                        booking.status === 'Upcoming' ? '#0000FF' : getStatusColor(booking.status),
                    },
                  ]}>
                  {booking.statusIcon && (
                    <Image
                      source={booking.statusIcon}
                      style={[
                        styles.statusIcon,
                        booking.status === 'Upcoming' && {tintColor: '#0000FF'},
                      ]}
                    />
                  )}
                  {booking.status === 'Upcoming' && (
                    <Image source={Images.clock} style={styles.upcomingClockIcon} />
                  )}
                  <Text
                    style={[
                      styles.statusText,
                      {
                        color:
                          booking.status === 'Upcoming' ? '#0000FF' : getStatusColor(booking.status),
                      },
                    ]}>
                    {booking.status}
                  </Text>
                </View>

                {(booking.status === 'Completed' || booking.status === 'Upcoming') && (
                  <View style={styles.priceSection}>
                    <Text style={styles.priceText}>{booking.price}</Text>
                    <Text style={styles.paidText}>Paid</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.cardDivider} />

            <View style={styles.cardFooter}>
              <View style={styles.durationInfo}>
                <Text style={styles.durationLabel}>Duration</Text>
                <Text style={styles.durationValue}>{booking.duration}</Text>
              </View>

              <View style={styles.cleanerInfo}>
                <Image
                  source={booking.cleanerImage}
                  style={styles.cleanerImage}
                />
                <View>
                  <Text style={styles.cleanerLabel}>Cleaner</Text>
                  <Text style={styles.cleanerName}>{booking.cleanerName}</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.reorderBtn} onPress={() => navigation.navigate('MyCart')}>
                <Image source={Images.reorder} style={styles.reorderIcon} />
                <Text style={styles.reorderText}>Reorder</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.loveServicesCard}>
          <Image source={Images.wallet2} style={styles.heartIcon} />
          <View style={styles.loveServicesText}>
            <Text style={styles.loveServicesTitle}>Loved our services?</Text>
            <Text style={styles.loveServicesSubtitle}>
              Rebook in one tap and get your home spick again!
            </Text>
          </View>
          <Image source={Images.rightarrow} style={styles.arrowIcon} />
        </View>
      </ScrollView>
    </View>
  );
};

export default MyBookingScreen;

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
  headerContent: {
    flex: 1,
    marginLeft: wp(3),
  },
  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  headerSubtitle: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
  helpIcon: {
    width: wp(6),
    height: wp(8),
  },
  content: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    paddingBottom: hp(4),
  },
  tabRow: {
    flexDirection: 'row',
    marginBottom: hp(2),
  },
  tabItem: {
    paddingVertical: hp(1),
    paddingHorizontal: wp(4),
    borderRadius: wp(20),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: wp(2),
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
  bookingCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    marginBottom: hp(2),
    paddingVertical: wp(4),
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    paddingHorizontal: wp(4),
    alignItems: 'flex-start',
  },
  serviceIconWrapper: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(4),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  serviceIcon: {
    width: wp(8),
    height: wp(8),
    tintColor: Colors.white,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.5),
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(0.5),
  },
  dateTimeIcon: {
    width: wp(3.5),
    height: wp(3.5),
    marginRight: wp(1),
    tintColor: Colors.textSecondary,
  },
  dateTime: {
    fontSize: fp(10),
    color: Colors.textSecondary,
  },
  dotSeparator: {
    fontSize: fp(10),
    color: Colors.textSecondary,
    marginHorizontal: wp(1),
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    width: wp(3.5),
    height: wp(3.5),
    marginRight: wp(1.5),
    tintColor: Colors.textSecondary,
  },
  locationText: {
    fontSize: fp(10),
    color: Colors.textSecondary,
    flex: 1,
  },
  cardRightSection: {
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: wp(4),
    paddingVertical: hp(0.5),
    paddingHorizontal: wp(2.5),
    marginBottom: hp(1),
  },
  upcomingClockIcon: {
    width: wp(3.5),
    height: wp(3.5),
    marginRight: wp(1),
    tintColor: '#0000FF',
  },
  statusIcon: {
    width: wp(3.5),
    height: wp(3.5),
    marginRight: wp(1),
  },
  statusText: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
  },
  priceSection: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  paidText: {
    fontSize: fp(10),
    color: Colors.textSecondary,
    marginTop: hp(0.2),
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: hp(1.5),
    marginHorizontal: wp(4),
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(4),
  },
  durationInfo: {
    marginRight: wp(4),
  },
  durationLabel: {
    fontSize: fp(10),
    color: Colors.textSecondary,
  },
  durationValue: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.primary,
    marginTop: hp(0.2),
  },
  cleanerInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cleanerImage: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    marginRight: wp(2),
  },
  cleanerLabel: {
    fontSize: fp(10),
    color: Colors.textSecondary,
  },
  cleanerName: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  reorderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: wp(5),
    paddingVertical: hp(0.8),
    paddingHorizontal: wp(4),
  },
  reorderIcon: {
    width: wp(3.5),
    height: wp(3.5),
    marginRight: wp(1.5),
    tintColor: Colors.primary,
  },
  reorderText: {
    fontSize: fp(11),
    fontFamily: Fonts.Medium,
    color: Colors.primary,
  },
  loveServicesCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    padding: wp(4),
    marginTop: hp(2),
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  heartIcon: {
    width: wp(8),
    height: wp(8),
    marginRight: wp(3),
  },
  loveServicesText: {
    flex: 1,
  },
  loveServicesTitle: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
  },
  loveServicesSubtitle: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    lineHeight: fp(16),
  },
  arrowIcon: {
    width: wp(3),
    height: wp(3),
    tintColor: Colors.primary,
  },
});
