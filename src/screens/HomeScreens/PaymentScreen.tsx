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
  Modal,
  Alert,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Payment'>;
};

const paymentMethods = [
  {id: 'mastercard', image: 'mastercard', label: 'Mastercard'},
  {id: 'paypal', image: 'paypal', label: 'PayPal'},
  {id: 'visa', image: 'visa', label: 'Visa'},
];

const getPaymentImage = (key: string) => {
  switch (key) {
    case 'mastercard':
      return Images.mastercard;
    case 'paypal':
      return Images.paypal;
    case 'visa':
      return Images.visa;
    default:
      return Images.mastercard;
  }
};

const PaymentScreen = ({navigation}: Props) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('mastercard');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailedModal, setShowFailedModal] = useState(false);

  const handlePayAndConfirm = () => {
    // Simulate payment - randomly succeed or fail for demo
    const isSuccess = Math.random() > 0.3;
    if (isSuccess) {
      setShowSuccessModal(true);
    } else {
      setShowFailedModal(true);
    }
  };

  const handleSuccessDone = () => {
    setShowSuccessModal(false);
    navigation.navigate('BookingConfirm');
  };

  const handleFailedDone = () => {
    setShowFailedModal(false);
  };

  const handleAddNew = () => {
    Alert.alert('Add Payment Method', 'Choose a payment method to add', [
      {text: 'Credit Card', onPress: () => {}},
      {text: 'Debit Card', onPress: () => {}},
      {text: 'Net Banking', onPress: () => {}},
      {text: 'UPI', onPress: () => {}},
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Image
            source={Images.back}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Shipping to */}
        <View style={styles.shippingSection}>
          <View style={styles.shippingHeader}>
            <Text style={styles.shippingLabel}>Shipping to</Text>
            <TouchableOpacity>
              <Text style={styles.changeBtn}>Change</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.addressCard}>
            <View style={styles.addressIconContainer}>
              <Image
                source={Images.home}
                style={styles.addressIcon}
                resizeMode="contain"
              />
            </View>
            <View style={styles.addressInfo}>
              <Text style={styles.addressTitle}>Home</Text>
              <Text style={styles.addressText}>
                Near MC College, Barpeta Town
              </Text>
              <Text style={styles.addressText}>Assam 145621, India</Text>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.paymentSection}>
          <Text style={styles.paymentTitle}>Payment Method</Text>
          <View style={styles.paymentMethodsRow}>
            <TouchableOpacity
              style={styles.addMethodBtn}
              onPress={handleAddNew}>
              <Text style={styles.addMethodPlus}>+</Text>
            </TouchableOpacity>
            {paymentMethods.map(method => (
              <TouchableOpacity
                key={method.id}
                style={[
                  styles.paymentMethodCard,
                  selectedMethod === method.id &&
                    styles.paymentMethodCardSelected,
                ]}
                onPress={() => setSelectedMethod(method.id)}>
                <Image
                  source={getPaymentImage(method.image)}
                  style={styles.paymentMethodImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ))}
          </View>

          {/* Add New Button */}
          <TouchableOpacity style={styles.addNewBtn} onPress={handleAddNew}>
            <Text style={styles.addNewPlus}>+</Text>
            <Text style={styles.addNewText}>ADD NEW</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Fixed Bottom */}
      <View style={styles.fixedBottom}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalItems}>(2 items)</Text>
          <Text style={styles.totalAmount}>₹ 580.00</Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={handlePayAndConfirm}>
          <Text style={styles.payBtnText}>PAY & CONFIRM</Text>
        </TouchableOpacity>
      </View>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent={true}
        statusBarTranslucent={true}
        animationType="fade"
        onRequestClose={() => setShowSuccessModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Image
              source={Images.success}
              style={styles.modalIcon}
              resizeMode="contain"
            />
            <Text style={styles.modalTitle}>Order Placed</Text>
            <Text style={styles.modalMessage}>
              Your money has been successfully{'\n'}sent to Christian Dawson
            </Text>
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={handleSuccessDone}>
              <Text style={styles.modalBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Failed Modal */}
      <Modal
        visible={showFailedModal}
        transparent={true}
        statusBarTranslucent={true}
        animationType="fade"
        onRequestClose={() => setShowFailedModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Image
              source={Images.cancel}
              style={styles.modalIcon}
              resizeMode="contain"
            />
            <Text style={styles.modalTitle}>Order Failed</Text>
            <Text style={[styles.modalMessage, {color: '#EF4444'}]}>
              Your order has been failed try again!
            </Text>
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={handleFailedDone}>
              <Text style={styles.modalBtnText}>Done</Text>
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
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  backBtn: {
    justifyContent: 'center',
    alignItems: 'center',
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
  headerPlaceholder: {
    width: wp(10),
  },
  scrollContent: {
    paddingBottom: hp(20),
  },

  // Shipping
  shippingSection: {
    paddingHorizontal: wp(5),
    paddingTop: hp(2.5),
  },
  shippingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  shippingLabel: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  changeBtn: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.5),
  },
  addressIconContainer: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  addressIcon: {
    width: wp(8),
    height: wp(8),
  },
  addressInfo: {
    flex: 1,
  },
  addressTitle: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
  },
  addressText: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    lineHeight: fp(18),
  },

  // Payment Method
  paymentSection: {
    paddingHorizontal: wp(5),
    paddingTop: hp(3),
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: hp(2),
  },
  paymentTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(2),
  },
  paymentMethodsRow: {
    flexDirection: 'row',
    gap: wp(3),
    marginBottom: hp(2.5),
  },
  addMethodBtn: {
    width: wp(16),
    height: wp(14),
    borderRadius: wp(3),
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMethodPlus: {
    fontSize: fp(22),
    color: '#9CA3AF',
    fontFamily: Fonts.Regular,
  },
  paymentMethodCard: {
    width: wp(20),
    height: wp(14),
    borderRadius: wp(3),
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },
  paymentMethodCardSelected: {
    borderColor: '#1496A3',
    borderWidth: 2,
  },
  paymentMethodImage: {
    width: wp(12),
    height: wp(8),
  },
  addNewBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#1496A3',
    borderRadius: wp(7),
    paddingVertical: hp(1.5),
    gap: wp(2),
  },
  addNewPlus: {
    fontSize: fp(16),
    color: '#1496A3',
    fontFamily: Fonts.Bold,
  },
  addNewText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },

  // Fixed Bottom
  fixedBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
    paddingBottom: Platform.OS === 'android' ? hp(2) : hp(4),
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: hp(1.5),
  },
  totalLabel: {
    fontSize: fp(18),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
    marginRight: wp(3),
  },
  totalItems: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    flex: 1,
  },
  totalAmount: {
    fontSize: fp(22),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
  },
  payBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(7),
    paddingVertical: hp(1.8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  payBtnText: {
    fontSize: fp(16),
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
    width: wp(30),
    height: wp(30),
    marginBottom: hp(2),
  },
  modalTitle: {
    fontSize: fp(20),
    fontFamily: Fonts.ExtraBold,
    color: Colors.textDark,
    marginBottom: hp(1),
  },
  modalMessage: {
    fontSize: fp(13),
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: fp(20),
    marginBottom: hp(3),
  },
  modalBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(7),
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(20),
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  modalBtnText: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default PaymentScreen;
