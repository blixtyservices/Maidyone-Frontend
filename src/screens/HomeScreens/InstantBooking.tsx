import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  FlatList,
  TextInput,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import LinearGradient from 'react-native-linear-gradient';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'InstantBooking'>;
};

const daysOfWeek = ['2', '3', '4', '5', '6', '7', '8', '9'];
const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const timeSlotsAM = [
  {time: '08:00 AM', selected: false},
  {time: '09:00 AM', selected: false},
  {time: '10:00 AM', selected: false},
  {time: '11:00 AM', selected: true},
];

const timeSlotsPM = [
  {time: '12:00 PM', selected: false},
  {time: '01:00 PM', selected: false},
  {time: '02:00 PM', selected: false},
  {time: '03:00 PM', selected: false},
];

const InstantBooking = ({navigation}: Props) => {
  const [selectedDate, setSelectedDate] = useState(2);
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [preference, setPreference] = useState('instant');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const [services, setServices] = useState([
    {
      id: 'window',
      title: 'Window cleaning',
      description: 'Hide your window seal..',
      price: 149,
      added: false,
      image: Images.mop,
    },
    {
      id: 'bathroom',
      title: 'Bathroom deep clean',
      description: 'Deep clean edges..',
      price: 199,
      added: false,
      image: Images.bathroom,
    },
    {
      id: 'sofa',
      title: 'Sofa cleaning',
      description: 'Remove dust and stains',
      price: 149,
      added: false,
      image: Images.sofa,
    },
  ]);

  const toggleService = (id: string) => {
    setServices(prev =>
      prev.map(s => (s.id === id ? {...s, added: !s.added} : s)),
    );
    setShowConfirmation(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={Images.back}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Instant Booking</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Service Header */}
        <LinearGradient
          colors={['#1496A3', '#0d7a8400']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.banner}>
          <View style={styles.bannerContent}>
            <View style={styles.bannerIconAndTitleSection}>
              <View style={styles.bannerIconBox}>
                <Image
                  source={Images.solarhome}
                  style={styles.bannerIcon}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.bannerTitleAndBadgeSection}>
                <Text style={styles.bannerServiceName}>Room cleaning</Text>
                <View style={styles.bannerBhkBadge}>
                  <Text style={styles.bannerBhkText}>3BHK</Text>
                </View>
              </View>
            </View>
            <View style={styles.bannerBottomRow}>
              <View style={styles.bannerPriceSection}>
                <Text style={styles.bannerPrice}>₹399</Text>
                <Text style={styles.bannerPriceLabel}>Total Price</Text>
              </View>
              <View style={styles.bannerDividerLine} />
              <View style={styles.bannerDurationSection}>
                <Text style={styles.bannerDuration}>45 Mins</Text>
                <Text style={styles.bannerDurationLabel}>Duration</Text>
              </View>
            </View>
          </View>
          <Image
            source={Images.splash2}
            style={styles.bannerImage}
            resizeMode="contain"
          />
        </LinearGradient>

        {/* Your Address Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Your Address</Text>
          <View style={styles.addressCard}>
            <Image
              source={Images.home2}
              style={styles.addressIcon}
              resizeMode="contain"
            />
            <View style={styles.addressContent}>
              <Text style={styles.addressTitle}>123 Main street, Apt 40</Text>
              <Text style={styles.addressSubtitle}>New York NY 10001, USA</Text>
            </View>
            <TouchableOpacity style={styles.changeBox}>
              <Text style={styles.changeLink}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Add Services Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Add service</Text>
          <View style={styles.servicesList}>
            {services.map(service => (
              <View style={styles.serviceItem} key={service.id}>
                <Image
                  source={service.image}
                  style={styles.serviceIcon}
                  resizeMode="contain"
                />
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceDescription}>
                    {service.description}
                  </Text>
                </View>
                <View style={styles.servicePrice}>
                  <Text style={styles.servicePriceText}>₹{service.price}</Text>
                </View>
                <TouchableOpacity
                  style={styles.addServiceBtn}
                  onPress={() => toggleService(service.id)}>
                  <Text style={styles.addServiceText}>
                    {service.added ? 'Remove' : '+ Add'}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Special Instructions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            3. Special Instructions (Optional)
          </Text>
          <TextInput
            style={styles.instructionsInput}
            placeholder="Add any special instructions for the cleaner..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={4}
            value={specialInstructions}
            onChangeText={setSpecialInstructions}
          />
        </View>

        {/* Booking Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Booking summary</Text>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Summary</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Room Cleaning (3BHK)</Text>
              <Text style={styles.summaryText}>₹399</Text>
            </View>
            {services
              .filter(s => s.added)
              .map(s => (
                <View style={styles.summaryRow} key={s.id}>
                  <Text style={styles.summaryText}>{s.title}</Text>
                  <Text style={styles.summaryText}>₹{s.price}</Text>
                </View>
              ))}
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Platform Fee</Text>
              <Text style={styles.summaryText}>₹29</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Tax & Charges</Text>
              <Text style={styles.summaryText}>₹18</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>
                {(() => {
                  const base = 399;
                  const servicesTotal = services
                    .filter(s => s.added)
                    .reduce((a, b) => a + b.price, 0);
                  const fees = 29 + 18;
                  return `₹${base + servicesTotal + fees}`;
                })()}
              </Text>
            </View>
          </View>
          <View style={{height: hp(10)}} />
        </View>
      </ScrollView>

      {/* Confirmation banner shown after confirm */}
      {showConfirmation && (
        <View style={styles.confirmationBanner}>
          <Text style={styles.confirmationText}>
            Cleaner arrives in 15-30 mins
          </Text>
          <View style={styles.confirmationServices}>
            {services.filter(s => s.added).length === 0 ? (
              <Text style={styles.confirmationSmall}>
                No extra services added
              </Text>
            ) : (
              services
                .filter(s => s.added)
                .map(s => (
                  <Text style={styles.confirmationSmall} key={s.id}>
                    {s.title} - ₹{s.price}
                  </Text>
                ))
            )}
          </View>
        </View>
      )}

      {/* Floating Confirm Booking Button */}
      <View style={styles.floatingButtonContainer}>
        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={() => {
            navigation.navigate('MyCart');
          }}>
          <Image
            source={Images.spark}
            style={styles.buttonIcon}
            resizeMode="contain"
          />
          <View style={styles.confirmBtnTextContainer}>
            <Text style={styles.confirmBtnText}>Confirm Instant Booking</Text>
            <Text style={styles.confirmBtnSubText}>
              Cleaner arrives in 15-30 mins
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingBottom: hp(1.5),
    paddingHorizontal: wp(4),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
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
  headerRight: {
    width: wp(10),
  },
  scrollContent: {
    paddingBottom: hp(3),
  },

  // Banner
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: wp(5),
    paddingTop: hp(1),
    overflow: 'visible',
    minHeight: hp(22),
  },
  // CHANGED: Added justifyContent to push content to bottom
  bannerContent: {
    flex: 1,
    paddingBottom: hp(2),
    justifyContent: 'space-between',
  },
  bannerTopRow: {
    display: 'none',
  },
  bannerIconAndTitleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    width: wp(50),
    marginBottom: hp(2),
    position: 'relative',
  },
  bannerIconBox: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
    marginBottom: wp(1),
  },
  bannerIcon: {
    width: wp(7),
    height: wp(7),
    tintColor: Colors.white,
  },
  bannerTitleAndBadgeSection: {
    marginLeft: wp(3),
    zIndex: 10,
  },
  bannerServiceName: {
    fontSize: fp(20),
    fontFamily: Fonts.Bold,
    color: Colors.white,
    marginBottom: hp(0.3),
  },
  bannerBhkBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.3),
    backgroundColor: 'transparent',
    borderRadius: wp(1.5),
    borderWidth: 1,
    borderColor: Colors.white,
  },
  bannerBhkText: {
    fontSize: fp(10),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  bannerImage: {
    width: wp(35),
    height: hp(22),
    marginRight: wp(5),
    marginTop: hp(-1),
  },
  // CHANGED: Bottom row positioned at bottom of banner with increased top margin
  bannerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
    width: '100%',
    paddingBottom: hp(0),
    marginTop: hp(3),
  },
  bannerPriceSection: {},
  bannerPrice: {
    fontSize: fp(18),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
  },
  bannerPriceLabel: {
    fontSize: fp(10),
    color: 'rgba(255,255,255,0.8)',
    marginTop: hp(0.2),
    fontFamily: Fonts.Medium,
  },
  bannerDividerLine: {
    width: 1,
    height: hp(3),
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: wp(2),
  },
  bannerDurationSection: {},
  bannerDuration: {
    fontSize: fp(16),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
  },
  bannerDurationLabel: {
    fontSize: fp(9),
    color: 'rgba(255,255,255,0.8)',
    marginTop: hp(0.2),
    fontFamily: Fonts.Medium,
  },
  bannerLabel: {
    fontSize: fp(15),
    color: 'rgba(255,255,255,0.8)',
    marginBottom: hp(2),
    fontFamily: Fonts.Bold,
  },
  bannerTitle: {
    fontSize: fp(30),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
    lineHeight: fp(34),
    marginBottom: hp(2),
  },
  bannerMeta: {
    flexDirection: 'row',
    gap: wp(2),
  },
  bannerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp(4),
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.4),
    gap: wp(1),
  },
  bannerPillIcon: {
    width: wp(3),
    height: wp(3),
  },
  bannerPillText: {
    fontSize: fp(10),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },

  section: {
    paddingHorizontal: wp(4),
    marginTop: hp(2),
  },
  sectionTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1),
  },
  dateSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(1),
  },
  calendarBtnSmall: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(2),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarIconSmall: {
    width: wp(5),
    height: wp(5),
    tintColor: '#1496A3',
  },
  dateContainer: {
    flexDirection: 'row',
    gap: wp(2),
    alignItems: 'center',
  },
  dateBox: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  dateBoxSelected: {
    backgroundColor: '#1496A3',
    borderColor: '#1496A3',
  },
  dateDay: {
    fontSize: fp(9),
    color: Colors.textSecondary,
    fontFamily: Fonts.Medium,
  },
  dateDaySelected: {
    color: Colors.white,
  },
  dateNumber: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginTop: hp(0.3),
  },
  dateNumberSelected: {
    color: Colors.white,
  },
  preferenceContainer: {
    flexDirection: 'row',
    gap: wp(3),
  },
  preferenceBtn: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
  },
  preferenceBtnSelected: {
    backgroundColor: '#1496A3',
    borderColor: '#1496A3',
  },
  preferenceContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  preferenceTextContainer: {
    flex: 1,
  },
  prefIcon: {
    width: wp(6),
    height: wp(6),
  },
  prefText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  prefTextSelected: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  prefSubText: {
    fontSize: fp(9),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
  prefSubTextSelected: {
    fontSize: fp(9),
    color: 'rgba(255,255,255,0.8)',
    marginTop: hp(0.3),
  },
  timeGrid: {
    flexDirection: 'row',
    gap: wp(2),
    marginBottom: hp(1),
  },
  timeBtn: {
    flex: 1,
    paddingVertical: hp(1.2),
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeBtnSelected: {
    backgroundColor: '#1496A3',
    borderColor: '#1496A3',
  },
  timeText: {
    fontSize: fp(12),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
  },
  timeTextSelected: {
    color: Colors.white,
  },
  addressCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
    gap: wp(3),
    marginBottom: hp(2),
  },
  addressIcon: {
    width: wp(8),
    height: wp(8),
    tintColor: '#1496A3',
  },
  addressContent: {
    flex: 1,
  },
  addressTitle: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  addressSubtitle: {
    fontSize: fp(10),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
  changeLink: {
    fontSize: fp(11),
    color: '#1496A3',
    fontFamily: Fonts.Medium,
  },
  changeBox: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.6),
    borderWidth: 1,
    borderColor: '#1496A3',
    borderRadius: wp(2),
  },
  instructionsInput: {
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
    fontSize: fp(12),
    color: Colors.textDark,
    fontFamily: Fonts.Medium,
    textAlignVertical: 'top',
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  confirmBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(3),
    paddingVertical: hp(1.8),
    paddingHorizontal: wp(4),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: wp(2),
  },
  buttonIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.white,
  },
  confirmBtnTextContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  confirmBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
    textAlign: 'left',
  },
  confirmBtnSubText: {
    fontSize: fp(10),
    color: 'rgba(255,255,255,0.9)',
    fontFamily: Fonts.Medium,
    marginTop: hp(0.4),
    textAlign: 'left',
  },
  servicesList: {
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    overflow: 'hidden',
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: wp(2),
  },
  serviceIcon: {
    width: wp(8),
    height: wp(8),
    tintColor: '#1496A3',
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.2),
  },
  serviceDescription: {
    fontSize: fp(9),
    color: Colors.textSecondary,
  },
  servicePrice: {
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.3),
  },
  servicePriceText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  addServiceBtn: {
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.4),
    borderWidth: 1,
    borderColor: '#1496A3',
    borderRadius: wp(1.5),
  },
  addServiceText: {
    fontSize: fp(10),
    color: '#1496A3',
    fontFamily: Fonts.Medium,
  },
  summaryCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: hp(0.8),
  },
  summaryLabel: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  summaryText: {
    fontSize: fp(11),
    color: Colors.textDark,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: hp(0.8),
  },
  totalLabel: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  totalAmount: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  serviceHeaderNew: {
    flexDirection: 'column',
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    marginHorizontal: wp(4),
    marginVertical: hp(1.5),
    borderRadius: wp(3),
    overflow: 'hidden',
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  iconAndTitleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: wp(2),
  },
  headerIconBox: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
    marginRight: wp(3),
  },
  headerIcon: {
    width: wp(10),
    height: wp(10),
    tintColor: Colors.white,
  },
  titleAndBadgeSection: {
    flex: 1,
  },
  headerServiceName: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.white,
    marginBottom: hp(0.5),
  },
  headerBhkBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: wp(2.5),
    paddingVertical: hp(0.3),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp(1.5),
    borderWidth: 1,
    borderColor: Colors.white,
  },
  headerBhkText: {
    fontSize: fp(9),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  headerImageNew: {
    width: wp(30),
    height: hp(14),
  },
  headerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  priceSection: {
    flex: 1,
  },
  headerPrice: {
    fontSize: fp(18),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
  },
  headerPriceLabel: {
    fontSize: fp(10),
    color: 'rgba(255,255,255,0.8)',
    marginTop: hp(0.2),
    fontFamily: Fonts.Medium,
  },
  dividerLine: {
    width: 1,
    height: hp(4),
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  durationSection: {
    flex: 5,
  },
  headerDuration: {
    fontSize: fp(16),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
  },
  headerDurationLabel: {
    fontSize: fp(9),
    color: 'rgba(255,255,255,0.8)',
    marginTop: hp(0.2),
    fontFamily: Fonts.Medium,
  },
  serviceHeader: {
    flexDirection: 'column',
    paddingLeft: wp(5),
    paddingTop: hp(2),
    paddingRight: wp(3),
    paddingBottom: hp(2),
    overflow: 'hidden',
    minHeight: hp(22),
    marginHorizontal: wp(4),
    marginVertical: hp(1.5),
    borderRadius: wp(3),
  },
  serviceContentLayout: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: hp(2),
    flex: 1,
  },
  serviceInfoLeft: {
    flex: 1,
  },
  serviceBadgeText: {
    fontSize: fp(15),
    color: 'rgba(255,255,255,0.8)',
    marginBottom: hp(1),
    fontFamily: Fonts.Bold,
  },
  serviceNameLarge: {
    fontSize: fp(28),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
    lineHeight: fp(32),
    marginBottom: hp(1.5),
  },
  bottomBadgesRow: {
    flexDirection: 'row',
    gap: wp(2),
  },
  bhkBadgeNew: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: Colors.white,
  },
  bhkTextNew: {
    fontSize: fp(10),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  headerImageLarge: {
    width: wp(35),
    height: hp(20),
    marginLeft: wp(2),
  },
  priceBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
  },
  durationBadgeBottom: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp(2),
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
    borderWidth: 1,
    borderColor: Colors.white,
  },
  durationTextBottom: {
    fontSize: fp(10),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  priceBottomInfo: {
    alignItems: 'flex-end',
  },
  priceAmountBottom: {
    fontSize: fp(18),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
  },
  priceLabelBottom: {
    fontSize: fp(9),
    color: 'rgba(255,255,255,0.8)',
    marginTop: hp(0.2),
  },
  confirmationBanner: {
    position: 'absolute',
    left: wp(4),
    right: wp(4),
    bottom: hp(12),
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(3),
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    alignItems: 'center',
  },
  confirmationText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.6),
  },
  confirmationServices: {
    width: '100%',
    alignItems: 'center',
  },
  confirmationSmall: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    marginTop: hp(0.2),
  },
});

export default InstantBooking;
