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
import LinearGradient from 'react-native-linear-gradient';

import {Fonts} from '../../../../constants/fonts';
const rebookServices = [
  {
    name: 'Moping at home',
    price: '₹99 - 149',
    time: '25 min  Away',
    image: 'brush',
  },
  {
    name: 'Room Cleaning',
    price: '₹149 - 199',
    time: '25 min  Away',
    image: 'bucket',
  },
  {
    name: 'Room Cleaning',
    price: '₹149 - 199',
    time: '25 min  Away',
    image: 'brush',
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

type RebookProps = {
  onServicePress: () => void;
};

const Rebook = ({onServicePress}: RebookProps) => {
  return (
    <>
      <Text style={[styles.sectionTitle, styles.sectionSpacing]}>
        Rebook Your Last Service
      </Text>
      <Text style={styles.rebookSubtitle}>
        Book the same service again in seconds
      </Text>
      <FlatList
        horizontal
        data={rebookServices}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => `rebook-${i}`}
        contentContainerStyle={styles.rebookList}
        renderItem={({item}) => (
          <TouchableOpacity onPress={onServicePress}>
            <LinearGradient
              colors={['#06B6D4', '#1496A3']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.rebookCard}>
              <View style={styles.rebookInfo}>
                <Text style={styles.rebookName}>{item.name}</Text>
                <Text style={styles.rebookPrice}>{item.price}</Text>
                {item.time ? (
                  <Text style={styles.rebookTime}>{item.time}</Text>
                ) : null}
              </View>
              <Image
                source={getServiceImage(item.image)}
                style={styles.rebookImage}
                resizeMode="contain"
              />
            </LinearGradient>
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
  rebookSubtitle: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginBottom: hp(1),
  },
  rebookList: {
    gap: wp(3),
    paddingRight: wp(2),
  },
  rebookCard: {
    width: wp(42),
    borderRadius: wp(3),
    padding: wp(2.2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  rebookInfo: {
    flex: 1,
  },
  rebookImage: {
    width: wp(16),
    height: wp(16),
  },
  rebookName: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  rebookPrice: {
    fontSize: fp(11),
    color: 'rgba(255,255,255,0.85)',
    fontFamily: Fonts.Bold,
  },
  rebookTime: {
    fontSize: fp(9),
    color: 'rgba(255,255,255,0.6)',
    marginTop: hp(0.3),
  },
});

export default Rebook;
