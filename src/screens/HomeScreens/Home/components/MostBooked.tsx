import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';

import {Fonts} from '../../../../constants/fonts';
const mostBooked = [
  {
    name: 'Moping at\nhome',
    price: '₹99 - 149',
    time: '35 min  Away',
    image: 'bucket',
  },
  {
    name: 'Cloth\nwashing',
    price: '₹199 -₹299',
    time: '20 min  Away',
    image: 'brush',
  },
  {
    name: 'Moping at\nhome',
    price: '₹49 - 99',
    time: '15 min  Away',
    image: 'bucket',
  },
];

const getServiceImage = (key: string) => {
  switch (key) {
    case 'bucket':
      return Images.bucket;
    case 'brush':
      return Images.brush;
    default:
      return Images.bucket;
  }
};

type MostBookedProps = {
  onServicePress: () => void;
};

const MostBooked = ({onServicePress}: MostBookedProps) => {
  return (
    <>
      <Text style={[styles.sectionTitle, styles.sectionSpacing]}>
        Most Booked services
      </Text>
      <FlatList
        horizontal
        data={mostBooked}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => `most-${i}`}
        contentContainerStyle={styles.horizontalList}
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.mostBookedCard}
            onPress={onServicePress}>
            <View style={styles.mostBookedInfo}>
              <Text style={styles.mostBookedName}>{item.name}</Text>
              <Text style={styles.mostBookedPrice}>{item.price}</Text>
              {item.time ? (
                <Text style={styles.mostBookedTime}>{item.time}</Text>
              ) : null}
            </View>
            <Image
              source={getServiceImage(item.image)}
              style={styles.mostBookedImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      />
    </>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  sectionSpacing: {
    marginTop: hp(2),
    marginBottom: hp(1.2),
  },
  horizontalList: {
    gap: wp(3),
    paddingRight: wp(2),
  },
  mostBookedCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(2),
    width: wp(42),
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    marginBottom: hp(1),
    marginTop: hp(1),
  },
  mostBookedInfo: {
    flex: 1,
  },
  mostBookedImage: {
    width: wp(16),
    height: wp(14),
  },
  mostBookedName: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  mostBookedPrice: {
    fontSize: fp(11),
    color: Colors.primary,
    fontFamily: Fonts.Bold,
    marginTop: hp(0.3),
  },
  mostBookedTime: {
    fontSize: fp(9),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
});

export default MostBooked;
