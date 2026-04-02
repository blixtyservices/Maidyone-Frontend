import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';

import {Fonts} from '../../../../constants/fonts';
const services = [
  {name: 'Bathroom\nCleaning', price: '₹149 - ₹199', image: 'brush'},
  {name: 'Utensil Washing', price: '₹149 - ₹199', image: 'bucket'},
  {name: 'Kitchen Cleaning\n(Basic)', price: '₹149 - ₹199', image: 'bucket'},
  {name: 'Bathroom', price: '₹149 - ₹199', image: 'brush'},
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

type ServicesGridProps = {
  onSeeAll: () => void;
  onServicePress: () => void;
};

const ServicesGrid = ({onSeeAll, onServicePress}: ServicesGridProps) => {
  return (
    <>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Get services in a minutes</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.servicesGrid}>
        <View style={styles.servicesColumnLeft}>
          {services
            .filter((_, i) => i % 2 === 0)
            .map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={onServicePress}
                style={[
                  styles.serviceCard,
                  item.name.includes('Kitchen') && styles.serviceCardTall,
                ]}>
                <View style={styles.serviceCardInfo}>
                  <Text style={styles.serviceCardName}>{item.name}</Text>
                  <Text style={styles.serviceCardPrice}>{item.price}</Text>
                </View>
                <Image
                  source={getServiceImage(item.image)}
                  style={styles.serviceCardImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ))}
        </View>
        <View style={styles.servicesColumnRight}>
          {services
            .filter((_, i) => i % 2 === 1)
            .map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={onServicePress}
                style={[
                  styles.serviceCard,
                  item.name.includes('Utensil') && styles.serviceCardTall,
                ]}>
                <View style={styles.serviceCardInfo}>
                  <Text style={styles.serviceCardName}>{item.name}</Text>
                  <Text style={styles.serviceCardPrice}>{item.price}</Text>
                </View>
                <Image
                  source={getServiceImage(item.image)}
                  style={styles.serviceCardImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ))}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.2),
  },
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  seeAll: {
    fontSize: fp(13),
    color: 'black',
    fontFamily: Fonts.ExtraBold,
    textDecorationLine: 'underline',
  },
  servicesGrid: {
    flexDirection: 'row',
    gap: wp(3),
    marginBottom: hp(1),
  },
  servicesColumnLeft: {
    flex: 1,
    gap: hp(1.5),
  },
  servicesColumnRight: {
    flex: 1,
    gap: hp(1.5),
  },
  serviceCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(3),
    minHeight: hp(12),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    position: 'relative',
  },
  serviceCardTall: {
    minHeight: hp(16),
  },
  serviceCardInfo: {
    flex: 1,
  },
  serviceCardImage: {
    width: wp(18),
    height: wp(16),
    position: 'absolute',
    right: wp(1),
    bottom: hp(1),
  },
  serviceCardName: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
  },
  serviceCardPrice: {
    fontSize: fp(10),
    color: Colors.primary,
    fontFamily: Fonts.Bold,
  },
});

export default ServicesGrid;
