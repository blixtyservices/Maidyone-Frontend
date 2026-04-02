// OrderHistory.tsx

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  Modal,
  TextInput,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'OrderHistory'>;
};

const orders = [
  {
    title: 'Bathroom Cleaning',
    date: '12 Feb 2025',
    price: '₹499',
    icon: 'bucket',
  },
  {title: 'Room Cleaning', date: '10 Feb 2025', price: '₹699', icon: 'mop'},
  {title: 'Kitchen Cleaning', date: '08 Feb 2025', price: '₹899', icon: 'mop'},
  {
    title: 'Full House Cleaning',
    date: '05 Feb 2025',
    price: '₹1499',
    icon: 'bucket',
  },
];

const getIcon = (key: string) => {
  switch (key) {
    case 'bucket':
      return Images.bucket;
    case 'mop':
      return Images.mop;
    default:
      return null;
  }
};

const OrderHistory = ({navigation}: Props) => {
  const [visible, setVisible] = useState(true);
  const [rating, setRating] = useState(0); // ✅ FIXED (no default selection)
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order History</Text>
        <View style={{width: wp(10)}} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {orders.map((item, index) => {
          const icon = getIcon(item.icon);
          return (
            <View key={index} style={styles.card}>
              <View style={styles.left}>
                {icon && (
                  <View style={styles.iconBox}>
                    <Image source={icon} style={styles.icon} />
                  </View>
                )}
                <View>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.date}>{item.date}</Text>
                </View>
              </View>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          );
        })}
      </ScrollView>

      {/* MODAL */}
      <Modal transparent visible={visible} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Booking feedback</Text>
            <Text style={styles.modalSubtitle}>
              Please rate your experience below
            </Text>

            {/* Stars */}
            <View style={styles.starRow}>
              {[1, 2, 3, 4, 5].map(i => (
                <TouchableOpacity key={i} onPress={() => setRating(i)}>
                  <Image
                    source={i <= rating ? Images.star22 : Images.star2}
                    style={styles.star}
                  />
                </TouchableOpacity>
              ))}
              <Text style={styles.ratingText}>
                {rating > 0 ? `${rating}/5 stars` : ''}
              </Text>
            </View>

            {/* Input */}
            <Text style={styles.label}>Additional feedback</Text>
            <TextInput
              placeholder="My Feedback!!"
              placeholderTextColor="#9CA3AF"
              value={feedback}
              onChangeText={setFeedback}
              style={styles.input}
              multiline
            />

            {/* Done */}
            <TouchableOpacity
              style={styles.doneBtn}
              onPress={() => setVisible(false)}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>OR</Text>

            {/* Bottom Buttons */}
            <View style={styles.bottomRow}>
              <TouchableOpacity style={styles.bottomBtn}>
                <Image source={Images.home2} style={styles.bottomIcon} />
                <Text style={styles.bottomText}>Home</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.bottomBtn}>
                <Image source={Images.rebook} style={styles.bottomIcon} />
                <Text style={styles.bottomText}>Rebooking</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default OrderHistory;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.white},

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
  },

  backIcon: {width: wp(10), height: wp(10)},

  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: '#111827', // ✅ stronger black
  },

  scrollContent: {padding: wp(4), paddingBottom: hp(5)},

  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: wp(4),
    padding: wp(4),
    marginBottom: hp(1.5),
  },

  left: {flexDirection: 'row', alignItems: 'center'},

  iconBox: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(3),
    backgroundColor: '#E6F7F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },

  icon: {width: wp(6), height: wp(6)},

  title: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#111827', // ✅ black
  },

  date: {
    fontSize: fp(12),
    color: '#6B7280',
  },

  price: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: '#1496A3',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: wp(5),
  },

  modalCard: {
    backgroundColor: '#fff',
    borderRadius: wp(6),
    padding: wp(5),
  },

  modalTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    textAlign: 'center',
    color: '#111827',
  },

  modalSubtitle: {
    textAlign: 'center',
    marginTop: hp(0.5),
    color: '#6B7280',
  },

  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(2),
    alignSelf: 'center',
  },

  star: {
    width: wp(8),
    height: wp(8),
    marginRight: wp(1),
  },

  ratingText: {
    marginLeft: wp(2),
    color: '#6B7280',
  },

  label: {
    marginTop: hp(2),
    fontSize: fp(13),
    color: '#111827',
  },

  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    padding: wp(3),
    marginTop: hp(1),
    height: hp(12),
    textAlignVertical: 'top',
    color: '#111827',
  },

  doneBtn: {
    backgroundColor: '#1F8A8A',
    paddingVertical: hp(1.5),
    borderRadius: wp(3),
    marginTop: hp(2),
    alignItems: 'center',
  },

  doneText: {
    color: '#fff',
    fontFamily: Fonts.Bold,
  },

  orText: {
    textAlign: 'center',
    marginVertical: hp(1.5),
    color: '#6B7280',
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  bottomBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    padding: wp(3),
    width: '48%',
    justifyContent: 'center',
  },

  bottomIcon: {
    width: wp(5),
    height: wp(5),
    marginRight: wp(2),
  },

  bottomText: {
    fontSize: fp(13),
    fontFamily: Fonts.Bold,
    color: '#111827',
  },
});
