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
  FlatList,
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
  navigation: NativeStackNavigationProp<RootStackParamList, 'MyCart'>;
};

type CartItem = {
  name: string;
  provider: string;
  price: number;
  image: string;
};

const initialCartItems: CartItem[] = [
  {
    name: 'Room cleaning',
    provider: 'Fashion Hub',
    price: 199,
    image: 'roomcleaning',
  },
  {
    name: 'Bathroom cleaning',
    provider: 'Fashion Hub',
    price: 199,
    image: 'roomcleaning',
  },
];

const moreServices = [
  {
    name: 'Window Cleaning',
    price: '₹25',
    time: '5-10 min',
    rating: '4.4',
    image: 'splash2',
  },
  {
    name: 'Window Cleaning',
    price: '₹25',
    time: '5-10 min',
    rating: '4.4',
    image: 'splash2',
  },
  {
    name: 'Window Cleaning',
    price: '₹25',
    time: '5-10 min',
    rating: '4.4',
    image: 'splash2',
  },
];

const addresses = [
  {
    id: '1',
    name: 'Home',
    address: '123 Main Street, Apt 4B, New York, NY 10001',
    isDefault: true,
  },
  {
    id: '2',
    name: 'Office',
    address: '456 Business Park, Floor 3, New York, NY 10002',
    isDefault: false,
  },
  {
    id: '3',
    name: 'Gym',
    address: '789 Fitness Avenue, New York, NY 10003',
    isDefault: false,
  },
];

const getServiceImage = (key: string) => {
  switch (key) {
    case 'splash2':
      return Images.splash2;
    default:
      return Images.splash2;
  }
};

const getCartImage = (key: string) => {
  switch (key) {
    case 'roomcleaning':
      return Images.roomcleaning;
    case 'splash2':
      return Images.splash2;
    default:
      return Images.splash2;
  }
};

const MyCartScreen = ({navigation}: Props) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [quantities, setQuantities] = useState<{[key: number]: number}>(
    initialCartItems.reduce((acc, _, index) => ({...acc, [index]: 1}), {}),
  );
  const [couponCode, setCouponCode] = useState('');
  const [likedServices, setLikedServices] = useState<{[key: number]: boolean}>(
    {},
  );
  const [showAddressPopup, setShowAddressPopup] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(addresses[0]);

  const toggleLike = (index: number) => {
    setLikedServices(prev => ({...prev, [index]: !prev[index]}));
  };

  const updateQuantity = (index: number, delta: number) => {
    setQuantities(prev => {
      const newQty = (prev[index] || 1) + delta;
      if (newQty < 1) {
        // Remove item from cart
        const newCart = cartItems.filter((_, i) => i !== index);
        setCartItems(newCart);
        const newQuantities: {[key: number]: number} = {};
        newCart.forEach((_, i) => {
          newQuantities[i] = i < index ? (prev[i] || 1) : (prev[i + 1] || 1);
        });
        return newQuantities;
      }
      return {...prev, [index]: newQty};
    });
  };

  const addToCart = (service: typeof moreServices[0]) => {
    const newItem: CartItem = {
      name: service.name,
      provider: 'Service Provider',
      price: parseInt(service.price.replace('₹', ''), 10),
      image: service.image,
    };
    const newIndex = cartItems.length;
    setCartItems(prev => [...prev, newItem]);
    setQuantities(prev => ({...prev, [newIndex]: 1}));
  };

  const handleSelectAddress = (address: (typeof addresses)[0]) => {
    setSelectedAddress(address);
    setShowAddressPopup(false);
  };

  const price = cartItems.reduce(
    (sum, item, index) => sum + item.price * (quantities[index] || 1),
    0,
  );
  const discount = 69.99;
  const shipping = 0;
  const totalAmount = price - discount + shipping;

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
        <Text style={styles.headerTitle}>My Cart</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Delivery Address */}
        <View style={styles.addressSection}>
          <Text style={styles.addressLabel}>Delivery Address:</Text>
          <View style={styles.addressRow}>
            <Text style={styles.addressText}>{selectedAddress.address}</Text>
            <View style={styles.changeButtonContainer}>
              <TouchableOpacity onPress={() => setShowAddressPopup(true)}>
                <Text style={styles.changeBtn}>Change</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Cart Items */}
        {cartItems.map((item, index) => (
          <View key={index} style={styles.cartItem}>
            <Image
              source={getCartImage(item.image)}
              style={styles.cartItemImage}
              resizeMode="cover"
            />
            <View style={styles.cartItemInfo}>
              <Text style={styles.cartItemName}>{item.name}</Text>
              <Text style={styles.cartItemProvider}>{item.provider}</Text>
              <Text style={styles.cartItemPrice}>₹{item.price}</Text>
            </View>
            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityBtn}
                onPress={() => updateQuantity(index, -1)}>
                <Text style={styles.quantityBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantities[index] || 1}</Text>
              <TouchableOpacity
                style={styles.quantityBtn}
                onPress={() => updateQuantity(index, 1)}>
                <Text style={styles.quantityBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Add more services */}
        <Text style={styles.addMoreTitle}>Add more services</Text>

        <FlatList
          horizontal
          data={moreServices}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => `more-${i}`}
          contentContainerStyle={styles.moreServicesList}
          renderItem={({item, index}) => (
            <View style={styles.moreCard}>
              <View style={styles.moreCardImageContainer}>
                <Image
                  source={getServiceImage(item.image)}
                  style={styles.moreCardImage}
                  resizeMode="cover"
                />
                {/* <TouchableOpacity
                  style={styles.heartBtn}
                  onPress={() => toggleLike(index)}>
                  <Image
                    source={
                      likedServices[index] ? Images.filledheart : Images.heart
                    }
                    style={styles.heartIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity> */}
                <View style={styles.ratingContainer}>
                  <Image
                    source={Images.star1}
                    style={styles.ratingStarIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              </View>
              <Text style={styles.moreCardName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.moreCardPrice}>
                Starting at{' '}
                <Text style={styles.moreCardPriceBold}>{item.price}</Text>
              </Text>
              <View style={styles.moreCardFooter}>
                <View style={styles.moreCardTime}>
                  <Image
                    source={Images.clock}
                    style={styles.moreCardTimeIcon}
                    resizeMode="contain"
                  />
                  <Text style={styles.moreCardTimeText}>{item.time}</Text>
                </View>
                <TouchableOpacity style={styles.plusBtn} onPress={() => addToCart(item)}>
                  <Image
                    source={Images.plus}
                    style={styles.plusIcon}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        {/* Coupon Code */}
        <Text style={styles.couponLabel}>Coupon Code</Text>
        <View style={styles.couponContainer}>
          <View style={styles.couponInputWrapper}>
            <TextInput
              style={styles.couponInput}
              placeholder="Enter coupon code"
              placeholderTextColor="#9CA3AF"
              value={couponCode}
              onChangeText={setCouponCode}
            />
          </View>
          <TouchableOpacity style={styles.couponAddBtn}>
            <Text style={styles.couponAddText}>ADD</Text>
          </TouchableOpacity>
        </View>

        {/* Price Summary */}
        <Text style={styles.priceSummaryTitle}>Price Summary</Text>
        <View style={styles.priceSummarySection}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.priceValue}>₹{price}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Discount</Text>
            <Text style={[styles.priceValue, {color: '#16A34A'}]}>
              -₹{discount.toFixed(2)}
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Shipping</Text>
            <Text style={[styles.priceValue, {color: '#000000'}]}>Free</Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        {/* Proceed to Pay */}
        <TouchableOpacity
          style={styles.proceedBtn}
          onPress={() => navigation.navigate('Payment')}>
          <Text style={styles.proceedBtnText}>Proceed to Pay</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Address Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showAddressPopup}
        onRequestClose={() => setShowAddressPopup(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Delivery Address</Text>
              <TouchableOpacity onPress={() => setShowAddressPopup(false)}>
                <Image
                  source={Images.cross}
                  style={styles.closeIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {addresses.map(address => (
                <TouchableOpacity
                  key={address.id}
                  style={[
                    styles.addressOption,
                    selectedAddress.id === address.id &&
                      styles.addressOptionSelected,
                  ]}
                  onPress={() => handleSelectAddress(address)}>
                  <View style={styles.addressOptionContent}>
                    <View style={styles.addressOptionHeader}>
                      <Text style={styles.addressOptionName}>
                        {address.name}
                      </Text>
                      {address.isDefault && (
                        <View style={styles.defaultBadge}>
                          <Text style={styles.defaultBadgeText}>Default</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.addressOptionText}>
                      {address.address}
                    </Text>
                  </View>
                  {selectedAddress.id === address.id && (
                    <Image
                      source={Images.tick}
                      style={styles.checkIcon}
                      resizeMode="contain"
                    />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.addNewAddressBtn}
              onPress={() => {
                setShowAddressPopup(false);
                Alert.alert(
                  'Add New Address',
                  'This feature will be available soon!',
                );
              }}>
              <Text style={styles.addNewAddressText}>+ Add New Address</Text>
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
    paddingBottom: hp(3),
  },

  // Address
  addressSection: {
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  addressLabel: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginBottom: hp(0.5),
  },
  addressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  addressText: {
    fontSize: fp(13),
    color: Colors.textDark,
    fontFamily: Fonts.Medium,
    flex: 1,
    marginRight: wp(3),
    lineHeight: fp(20),
  },
  changeButtonContainer: {
    backgroundColor: '#D9D9D9',
    borderRadius: wp(2),
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
  },
  changeBtn: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: Colors.primary,
  },

  // Cart Items
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  cartItemImage: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(2),
  },
  cartItemInfo: {
    flex: 1,
    marginLeft: wp(3),
  },
  cartItemName: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  cartItemProvider: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    marginTop: hp(0.2),
  },
  cartItemPrice: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
    marginTop: hp(0.3),
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp(2),
    overflow: 'hidden',
  },
  quantityBtn: {
    backgroundColor: 'transparent',
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.5),
    borderRadius: wp(1.5),
  },
  quantityBtnText: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  quantityText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    paddingHorizontal: wp(2),
    minWidth: wp(8),
    textAlign: 'center',
  },

  // Add more services
  addMoreTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    paddingHorizontal: wp(5),
    marginTop: hp(2),
    marginBottom: hp(0.5),
  },
  moreServicesList: {
    gap: wp(3),
    paddingHorizontal: wp(4),
    paddingTop: hp(0.5),
    paddingBottom: hp(1),
  },
  moreCard: {
    width: wp(42),
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
    overflow: 'hidden',
    paddingBottom: hp(0.5),
  },
  moreCardImageContainer: {
    width: '100%',
    height: hp(18),
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  moreCardImage: {
    width: wp(28),
    height: hp(18),
  },
  heartBtn: {
    position: 'absolute',
    top: hp(0.8),
    right: wp(2),
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    width: wp(4.5),
    height: wp(4.5),
  },
  ratingContainer: {
    position: 'absolute',
    bottom: hp(0.6),
    left: wp(2),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#15305F',
    borderRadius: wp(2),
    paddingHorizontal: wp(1.5),
    paddingVertical: hp(0.3),
    gap: wp(1),
  },
  ratingStarIcon: {
    width: wp(2.5),
    height: wp(2.5),
  },
  ratingText: {
    fontSize: fp(9),
    color: Colors.white,
    fontFamily: Fonts.Bold,
  },
  plusBtn: {
    width: wp(7),
    height: wp(7),
    borderRadius: wp(3.5),
    backgroundColor: '#1496A3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon: {
    width: wp(3),
    height: wp(3),
    tintColor: Colors.white,
  },
  moreCardName: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    paddingHorizontal: wp(2),
    marginTop: hp(0.8),
  },
  moreCardPrice: {
    fontSize: fp(11),
    color: Colors.textDark,
    paddingHorizontal: wp(2),
    marginTop: hp(0.2),
  },
  moreCardPriceBold: {
    fontFamily: Fonts.ExtraBold,
    color: '#1496A3',
    fontSize: fp(13),
  },
  moreCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.6),
  },
  moreCardTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(0.8),
  },
  moreCardTimeIcon: {
    width: wp(3),
    height: wp(3),
    tintColor: Colors.textSecondary,
  },
  moreCardTimeText: {
    fontSize: fp(10),
    color: Colors.textSecondary,
  },

  // Coupon
  couponLabel: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    paddingHorizontal: wp(5),
    marginTop: hp(2.5),
    marginBottom: hp(1),
  },
  couponContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: wp(5),
    gap: wp(3),
  },
  couponInputWrapper: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(2),
    overflow: 'hidden',
    backgroundColor: '#E5E7EB',
  },
  couponInput: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.2),
    fontSize: fp(13),
    color: Colors.textDark,
    backgroundColor: '#E5E7EB',
  },
  couponAddBtn: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(1.7),
    backgroundColor: '#1496A3',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp(2),
  },
  couponAddText: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: '#FFFFFF',
  },

  // Price Summary
  priceSummaryTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    paddingHorizontal: wp(5),
    marginTop: hp(2.5),
    marginBottom: hp(1.5),
  },
  priceSummarySection: {
    paddingHorizontal: wp(5),
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(1),
  },
  priceLabel: {
    fontSize: fp(13),
    color: Colors.textSecondary,
  },
  priceValue: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: hp(1),
    marginTop: hp(0.5),
  },
  totalLabel: {
    fontSize: fp(15),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  totalValue: {
    fontSize: fp(15),
    fontFamily: Fonts.ExtraBold,
    color: '#1496A3',
  },

  // Proceed
  proceedBtn: {
    backgroundColor: '#1496A3',
    borderRadius: wp(7),
    paddingVertical: hp(1.8),
    marginHorizontal: wp(5),
    marginTop: hp(3),
    marginBottom: hp(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  proceedBtnText: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: wp(5),
    borderTopRightRadius: wp(5),
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
    paddingBottom: hp(3),
    maxHeight: hp(70),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
    paddingBottom: hp(1),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  closeIcon: {
    width: wp(6),
    height: wp(6),
    tintColor: Colors.textSecondary,
  },
  addressOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(2),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  addressOptionSelected: {
    backgroundColor: '#F0F9F9',
  },
  addressOptionContent: {
    flex: 1,
  },
  addressOptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
    marginBottom: hp(0.5),
  },
  addressOptionName: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  defaultBadge: {
    backgroundColor: '#E8F8F8',
    borderRadius: wp(2),
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.2),
  },
  defaultBadgeText: {
    fontSize: fp(9),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
  addressOptionText: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    lineHeight: fp(18),
  },
  checkIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: '#1496A3',
  },
  addNewAddressBtn: {
    marginTop: hp(2),
    paddingVertical: hp(1.5),
    borderWidth: 1,
    borderColor: '#1496A3',
    borderRadius: wp(7),
    justifyContent: 'center',
    alignItems: 'center',
  },
  addNewAddressText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },
});

export default MyCartScreen;
