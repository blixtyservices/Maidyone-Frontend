import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  Modal,
  BackHandler,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import {useFocusEffect} from '@react-navigation/native';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'BookingConfirm'>;
};

const BookingConfirmScreen = ({navigation}: Props) => {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [showCancelledModal, setShowCancelledModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Handle physical back button press
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        // Navigate to Home when back button is pressed
        navigation.navigate('Home');
        return true; // Return true to prevent default behavior
      };

      // Add event listener for hardware back button
      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        // Remove event listener when screen is unfocused
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [navigation]),
  );

  const handleCancelBooking = () => {
    setShowCancelConfirm(true);
  };

  const handleConfirmCancel = () => {
    setShowCancelConfirm(false);
    setShowCancelledModal(true);
  };

  const handleCancelledDone = () => {
    setShowCancelledModal(false);
    navigation.navigate('Home');
  };

  const handleBackPress = () => {
    // Navigate directly to Home instead of going back
    navigation.navigate('Home');
  };

  const handleHelpPress = () => {
    navigation.navigate('HelpCenter');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBackPress}>
          <Image
            source={Images.back}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <View style={styles.headerSpacer} />
        <TouchableOpacity style={styles.helpBtn} onPress={handleHelpPress}>
          <Image
            source={Images.help1}
            style={styles.helpIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Booking Confirmed */}
        <View style={styles.confirmedRow}>
          <Image
            source={Images.success}
            style={styles.confirmedIcon}
            resizeMode="contain"
          />
          <Text style={styles.confirmedTitle}>Booking confirmed!</Text>
        </View>
        <Text style={styles.confirmedSubtitle}>
          Your maid has been successfully scheduled.
        </Text>

        {/* Booking Details Card with Shadow */}
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Services :</Text>
            <Text style={styles.detailValue}>Room cleaning</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date :</Text>
            <Text style={styles.detailValue}>Mon, 24</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Time :</Text>
            <Text style={styles.detailValue}>10:00 AM - 12:00PM</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Address :</Text>
            <Text style={styles.detailValue}>User home location</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Booking ID inside the box */}
          <View style={styles.bookingIdContainer}>
            <View style={styles.bookingIdRow}>
              <Text style={styles.bookingIdLabel}>Booking ID :</Text>
              <Text style={styles.bookingIdValue}>#MYDROOM12456</Text>
            </View>
            <TouchableOpacity
              style={styles.detailsBtn}
              onPress={() => setShowDetailsModal(true)}>
              <Text style={styles.detailsBtnText}>Details</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          style={styles.cancelBookingBtn}
          onPress={handleCancelBooking}>
          <Text style={styles.cancelBookingBtnText}>Cancel Booking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backToHomeBtn}
          onPress={() => navigation.navigate('Home')}>
          <Text style={styles.backToHomeBtnText}>Back to home</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Cancel Confirmation Modal */}
      <Modal
        visible={showCancelConfirm}
        transparent={true}
        statusBarTranslucent={true}
        animationType="fade"
        onRequestClose={() => setShowCancelConfirm(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Cancel Booking</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to cancel{'\n'}this booking?
            </Text>
            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={styles.modalNoBtn}
                onPress={() => setShowCancelConfirm(false)}>
                <Text style={styles.modalNoBtnText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalYesBtn}
                onPress={handleConfirmCancel}>
                <Text style={styles.modalYesBtnText}>Yes, Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Cancelled Modal */}
      <Modal
        visible={showCancelledModal}
        transparent={true}
        statusBarTranslucent={true}
        animationType="fade"
        onRequestClose={() => setShowCancelledModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Image
              source={Images.cancel}
              style={styles.modalIcon}
              resizeMode="contain"
            />
            <Text style={styles.modalTitle}>Booking Cancelled</Text>
            <Text style={styles.modalMessage}>
              Your Booking has been cancelled!
            </Text>
            <TouchableOpacity
              style={styles.modalDoneBtn}
              onPress={handleCancelledDone}>
              <Text style={styles.modalDoneBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Details Popup Modal */}
      <Modal
        visible={showDetailsModal}
        transparent={true}
        statusBarTranslucent={true}
        animationType="slide"
        onRequestClose={() => setShowDetailsModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.detailsModalContainer}>
            <View style={styles.detailsModalHeader}>
              <Text style={styles.detailsModalTitle}>Booking Details</Text>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setShowDetailsModal(false)}>
                <Text style={styles.closeBtnText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.detailsContent}>
                {/* Service Provider Info */}
                <View style={styles.detailsSection}>
                  <Text style={styles.detailsSectionTitle}>
                    Service Provider
                  </Text>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Name:</Text>
                    <Text style={styles.detailsItemValue}>Priya Sharma</Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Experience:</Text>
                    <Text style={styles.detailsItemValue}>5+ years</Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Rating:</Text>
                    <Text style={styles.detailsItemValue}>
                      ⭐ 4.8 (124 reviews)
                    </Text>
                  </View>
                </View>

                {/* Service Details */}
                <View style={styles.detailsSection}>
                  <Text style={styles.detailsSectionTitle}>
                    Service Details
                  </Text>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Service Type:</Text>
                    <Text style={styles.detailsItemValue}>Room Cleaning</Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Duration:</Text>
                    <Text style={styles.detailsItemValue}>2 hours</Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Total Amount:</Text>
                    <Text style={styles.detailsItemValue}>₹499</Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Payment Status:</Text>
                    <Text style={[styles.detailsItemValue, {color: '#10B981'}]}>
                      Paid
                    </Text>
                  </View>
                </View>

                {/* Location Details */}
                <View style={styles.detailsSection}>
                  <Text style={styles.detailsSectionTitle}>
                    Location Details
                  </Text>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Address:</Text>
                    <Text style={styles.detailsItemValue}>
                      123, Main Street,
                    </Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}></Text>
                    <Text style={styles.detailsItemValue}>Downtown Area,</Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}></Text>
                    <Text style={styles.detailsItemValue}>City - 110001</Text>
                  </View>
                </View>

                {/* Additional Info */}
                <View style={styles.detailsSection}>
                  <Text style={styles.detailsSectionTitle}>
                    Additional Information
                  </Text>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>
                      Special Requests:
                    </Text>
                    <Text style={styles.detailsItemValue}>
                      Use eco-friendly products
                    </Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Booking Date:</Text>
                    <Text style={styles.detailsItemValue}>March 24, 2024</Text>
                  </View>
                  <View style={styles.detailsItem}>
                    <Text style={styles.detailsItemLabel}>Booking Time:</Text>
                    <Text style={styles.detailsItemValue}>
                      10:00 AM - 12:00 PM
                    </Text>
                  </View>
                </View>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.detailsModalCloseBtn}
              onPress={() => setShowDetailsModal(false)}>
              <Text style={styles.detailsModalCloseBtnText}>Close</Text>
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
    backgroundColor: Colors.white,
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
  },
  backBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: wp(10),
    height: wp(10),
  },
  headerSpacer: {
    flex: 1,
  },
  helpBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpIcon: {
    width: wp(8),
    height: wp(8),
  },
  scrollContent: {
    paddingHorizontal: wp(5),
    paddingBottom: hp(5),
  },

  // Confirmed
  confirmedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(2),
    gap: wp(2),
  },
  confirmedIcon: {
    width: wp(7),
    height: wp(7),
  },
  confirmedTitle: {
    fontSize: fp(20),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
  },
  confirmedSubtitle: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    marginTop: hp(0.5),
    marginBottom: hp(3),
  },

  // Details Card with Shadow
  detailsCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: wp(4),
    padding: wp(5),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: hp(2),
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    // Shadow for Android
    elevation: 5,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: hp(1.2),
  },
  detailLabel: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    width: wp(22),
  },
  detailValue: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: hp(2),
  },
  bookingIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bookingIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  bookingIdLabel: {
    fontSize: fp(13),
    color: Colors.textSecondary,
  },
  bookingIdValue: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginLeft: wp(2),
  },
  detailsBtn: {
    borderWidth: 1.5,
    borderColor: '#1496A3',
    borderRadius: wp(3),
    paddingHorizontal: wp(4),
    paddingVertical: hp(0.6),
    backgroundColor: '#1496A310',
  },
  detailsBtnText: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },

  // Action Buttons
  cancelBookingBtn: {
    borderWidth: 1.5,
    borderColor: '#EF4444',
    borderRadius: wp(3),
    paddingVertical: hp(1.8),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  cancelBookingBtnText: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: '#EF4444',
  },
  backToHomeBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(3),
    paddingVertical: hp(1.8),
    justifyContent: 'center',
    alignItems: 'center',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    // Shadow for Android
    elevation: 3,
  },
  backToHomeBtnText: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: wp(75),
    backgroundColor: Colors.white,
    borderRadius: wp(5),
    paddingVertical: hp(4),
    paddingHorizontal: wp(6),
    alignItems: 'center',
  },
  modalIcon: {
    width: wp(25),
    height: wp(25),
    marginBottom: hp(2.5),
  },
  modalTitle: {
    fontSize: fp(20),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
    marginBottom: hp(1),
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: fp(20),
    marginBottom: hp(3),
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: wp(3),
    width: '100%',
  },
  modalNoBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: wp(7),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalNoBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  modalYesBtn: {
    flex: 1,
    backgroundColor: '#EF4444',
    borderRadius: wp(7),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalYesBtnText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  modalDoneBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(7),
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(20),
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  modalDoneBtnText: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },

  // Details Modal Styles
  detailsModalContainer: {
    width: wp(85),
    maxHeight: hp(80),
    backgroundColor: Colors.white,
    borderRadius: wp(5),
    overflow: 'hidden',
  },
  detailsModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#1496A3',
  },
  detailsModalTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.ExtraBold,
    color: Colors.white,
  },
  closeBtn: {
    width: wp(8),
    height: wp(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: fp(20),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  detailsContent: {
    padding: wp(5),
  },
  detailsSection: {
    marginBottom: hp(2.5),
    backgroundColor: '#F9FAFB',
    borderRadius: wp(3),
    padding: wp(4),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  detailsSectionTitle: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
    borderLeftWidth: 3,
    borderLeftColor: '#1496A3',
    paddingLeft: wp(2),
  },
  detailsItem: {
    flexDirection: 'row',
    marginBottom: hp(1),
    flexWrap: 'wrap',
  },
  detailsItemLabel: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    width: wp(25),
    fontFamily: Fonts.Medium,
  },
  detailsItemValue: {
    fontSize: fp(12),
    color: Colors.textDark,
    flex: 1,
    fontFamily: Fonts.Medium,
  },
  detailsModalCloseBtn: {
    backgroundColor: '#1496A3',
    marginHorizontal: wp(5),
    marginVertical: hp(2),
    paddingVertical: hp(1.5),
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsModalCloseBtnText: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default BookingConfirmScreen;
