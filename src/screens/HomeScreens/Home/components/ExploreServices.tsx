import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';

import {Fonts} from '../../../../constants/fonts';
const exploreServices = [
  {name: 'Moping', image: 'brush'},
  {name: 'Clothes', image: 'bucket'},
  {name: 'Press', image: 'brush'},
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

type ExploreServicesProps = {
  onSeeMore: () => void;
  onServicePress: () => void;
};

const ExploreServices = ({onSeeMore, onServicePress}: ExploreServicesProps) => {
  return (
    <>
      <Text style={[styles.sectionTitle, styles.sectionSpacing]}>
        Explore Services
      </Text>
      <View style={styles.exploreBox}>
        <View style={styles.exploreRow}>
          {exploreServices.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.exploreItem}
              onPress={onServicePress}>
              <View style={styles.exploreCircle}>
                <Image
                  source={getServiceImage(item.image)}
                  style={styles.exploreIcon}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.exploreName} numberOfLines={1}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.exploreItem} onPress={onSeeMore}>
            <View style={[styles.exploreCircle, styles.exploreCircleMore]}>
              <Text style={styles.exploreMoreText}>10+</Text>
            </View>
            <Text style={styles.exploreName}>See More</Text>
          </TouchableOpacity>
        </View>
      </View>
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
  exploreBox: {
    padding: wp(3),
    marginBottom: hp(1),
  },
  exploreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(1),
  },
  exploreItem: {
    alignItems: 'center',
    width: wp(16),
  },
  exploreCircle: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(0.5),
  },
  exploreCircleMore: {
    backgroundColor: Colors.primary,
  },
  exploreIcon: {
    width: wp(10),
    height: wp(10),
  },
  exploreName: {
    fontSize: fp(12),
    color: Colors.textDark,
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  exploreMoreText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default ExploreServices;
