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
  TextInput,
  ActivityIndicator,
  Modal,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import LinearGradient from 'react-native-linear-gradient';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ScheduleBooking'>;
};

const daysOfWeek = (() => {
  const today = new Date();
  const days = [];
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    days.push({
      day: date.getDate(),
      label: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()],
      month: date.getMonth(),
      year: date.getFullYear(),
    });
  }
  return days;
})();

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

const ScheduleBooking = ({navigation}: Props) => {
  const [selectedDate, setSelectedDate] = useState(daysOfWeek[0].day);
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [preference, setPreference] = useState('later');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSwitching, setIsSwitching] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<number | null>(null);

  const getMonthName = (month: number) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    return months[month];
  };

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(calendarMonth, calendarYear);
    const firstDay = getFirstDayOfMonth(calendarMonth, calendarYear);
    const days: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handleCalendarDateSelect = (day: number) => {
    setSelectedCalendarDate(day);
    setSelectedDate(day);
    setShowCalendar(false);
  };

  const handleInstantBookingNavigate = () => {
    setPreference('instant');
    setIsSwitching(true);
    setTimeout(() => {
      setIsSwitching(false);
      navigation.navigate('InstantBooking');
    }, 500);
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
        <Text style={styles.headerTitle}>Schedule Booking</Text>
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

        {/* Select Date Section */}
        <View style={styles.section}>
          <View style={styles.dateSectionHeader}>
            <Text style={styles.sectionTitle}>1. Select Date</Text>
            <View style={styles.dateSectionRight}>
              {selectedCalendarDate && (
                <Text style={styles.selectedDateText}>
                  {selectedCalendarDate} {getMonthName(calendarMonth)} {calendarYear}
                </Text>
              )}
              <TouchableOpacity style={styles.calendarBtnSmall} onPress={() => setShowCalendar(true)}>
                <Image
                  source={Images.calender}
                  style={styles.calendarIconSmall}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateContainer}>
            {daysOfWeek.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dateBox,
                  selectedDate === item.day && styles.dateBoxSelected,
                ]}
                onPress={() => setSelectedDate(item.day)}>
                <Text
                  style={[
                    styles.dateNumber,
                    selectedDate === item.day && styles.dateNumberSelected,
                  ]}>
                  {item.day}
                </Text>
                <Text
                  style={[
                    styles.dateDay,
                    selectedDate === item.day && styles.dateDaySelected,
                  ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Choose Preference Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Choose your preference</Text>
          <View style={styles.preferenceContainer}>
            <TouchableOpacity
              style={[
                styles.preferenceBtn,
                preference === 'instant' && styles.preferenceBtnSelected,
              ]}
              onPress={handleInstantBookingNavigate}>
              <View style={styles.preferenceContent}>
                <Image
                  source={Images.spark}
                  style={[
                    styles.prefIcon,
                    preference === 'instant' && {tintColor: Colors.white},
                  ]}
                  resizeMode="contain"
                />
                <View style={styles.preferenceTextContainer}>
                  <Text
                    style={[
                      styles.prefText,
                      preference === 'instant' && styles.prefTextSelected,
                    ]}>
                    Instant Booking
                  </Text>
                  <Text
                    style={[
                      styles.prefSubText,
                      preference === 'instant' && styles.prefSubTextSelected,
                    ]}>
                    Right now
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.preferenceBtn,
                preference === 'later' && styles.preferenceBtnSelected,
              ]}
              onPress={() => setPreference('later')}>
              <View style={styles.preferenceContent}>
                <Image
                  source={Images.calender}
                  style={[
                    styles.prefIcon,
                    preference === 'later' && {tintColor: Colors.white},
                  ]}
                  resizeMode="contain"
                />
                <View style={styles.preferenceTextContainer}>
                  <Text
                    style={[
                      styles.prefText,
                      preference === 'later' && styles.prefTextSelected,
                    ]}>
                    Schedule later
                  </Text>
                  <Text
                    style={[
                      styles.prefSubText,
                      preference === 'later' && styles.prefSubTextSelected,
                    ]}>
                    Choose time slot
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Select Time Slot Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>3. Select Time Slot</Text>
          <View style={styles.timeGrid}>
            {timeSlotsAM.map((slot, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.timeBtn,
                  selectedTime === slot.time && styles.timeBtnSelected,
                ]}
                onPress={() => setSelectedTime(slot.time)}>
                <Text
                  style={[
                    styles.timeText,
                    selectedTime === slot.time && styles.timeTextSelected,
                  ]}>
                  {slot.time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.timeGrid}>
            {timeSlotsPM.map((slot, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.timeBtn,
                  selectedTime === slot.time && styles.timeBtnSelected,
                ]}
                onPress={() => setSelectedTime(slot.time)}>
                <Text
                  style={[
                    styles.timeText,
                    selectedTime === slot.time && styles.timeTextSelected,
                  ]}>
                  {slot.time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Address Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>4. Tour Address</Text>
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

        {/* Special Instructions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            5. Special Instructions (Optional)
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
          <Text style={styles.sectionTitle}>6. Booking summary</Text>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Summary</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>Room Cleaning (3BHK)</Text>
              <Text style={styles.summaryText}>₹399</Text>
            </View>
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
              <Text style={styles.totalAmount}>₹446</Text>
            </View>
          </View>
          <View style={{height: hp(10)}} />
        </View>
      </ScrollView>

      {isSwitching && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#1496A3" />
        </View>
      )}

      {/* Floating Confirm Booking Button */}
      <View style={styles.floatingButtonContainer}>
        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={() => {
            if (preference === 'instant') {
              handleInstantBookingNavigate();
            } else {
              navigation.navigate('MyCart');
            }
          }}>
          <Text style={styles.confirmBtnText}>
            {preference === 'instant'
              ? 'Continue to Instant Booking'
              : 'Confirm Booking'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Calendar Modal */}
      <Modal
        visible={showCalendar}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCalendar(false)}>
        <View style={styles.calendarOverlay}>
          <View style={styles.calendarContainer}>
            <View style={styles.calendarHeader}>
              <TouchableOpacity onPress={() => {
                if (calendarMonth === 0) {
                  setCalendarMonth(11);
                  setCalendarYear(calendarYear - 1);
                } else {
                  setCalendarMonth(calendarMonth - 1);
                }
              }}>
                <Text style={styles.calendarNavBtn}>{'<'}</Text>
              </TouchableOpacity>
              <Text style={styles.calendarMonthText}>
                {getMonthName(calendarMonth)} {calendarYear}
              </Text>
              <TouchableOpacity onPress={() => {
                if (calendarMonth === 11) {
                  setCalendarMonth(0);
                  setCalendarYear(calendarYear + 1);
                } else {
                  setCalendarMonth(calendarMonth + 1);
                }
              }}>
                <Text style={styles.calendarNavBtn}>{'>'}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.calendarWeekRow}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <Text key={d} style={styles.calendarWeekDay}>{d}</Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {renderCalendarDays().map((day, index) => (
                <View key={index} style={styles.calendarDay}>
                  {day ? (
                    <TouchableOpacity
                      style={[
                        styles.calendarDayInner,
                        day === selectedCalendarDate && styles.calendarDaySelected,
                      ]}
                      onPress={() => handleCalendarDateSelect(day)}>
                      <Text style={[
                        styles.calendarDayText,
                        day === selectedCalendarDate && styles.calendarDayTextSelected,
                      ]}>
                        {day}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.calendarDayInner} />
                  )}
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={styles.calendarCloseBtn}
              onPress={() => setShowCalendar(false)}>
              <Text style={styles.calendarCloseBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  dateSectionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  selectedDateText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.primary,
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
    paddingRight: wp(4),
  },
  dateBox: {
    width: wp(13),
    height: wp(18),
    borderRadius: wp(7),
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
    fontSize: fp(10),
    color: Colors.textSecondary,
    fontFamily: Fonts.Medium,
    marginTop: hp(0.3),
  },
  dateDaySelected: {
    color: Colors.white,
  },
  dateNumber: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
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
  calendarOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarContainer: {
    width: wp(85),
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    padding: wp(5),
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
  },
  calendarNavBtn: {
    fontSize: fp(20),
    fontFamily: Fonts.Bold,
    color: Colors.primary,
    paddingHorizontal: wp(3),
  },
  calendarMonthText: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  calendarWeekRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: hp(1),
  },
  calendarWeekDay: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: Colors.textSecondary,
    width: wp(10),
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDay: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(0.5),
  },
  calendarDayInner: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarDaySelected: {
    backgroundColor: Colors.primary,
  },
  calendarDayText: {
    fontSize: fp(13),
    fontFamily: Fonts.Medium,
    color: Colors.textDark,
  },
  calendarDayTextSelected: {
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  calendarCloseBtn: {
    marginTop: hp(2),
    backgroundColor: Colors.primary,
    borderRadius: wp(3),
    paddingVertical: hp(1.2),
    alignItems: 'center',
  },
  calendarCloseBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default ScheduleBooking;
