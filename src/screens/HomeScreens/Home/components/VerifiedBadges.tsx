import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import {Colors} from '../../../../constants/colors';
import {wp, hp, fp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';
import LinearGradient from 'react-native-linear-gradient';

import {Fonts} from '../../../../constants/fonts';
const VerifiedBadges = () => {
  return (
    <>
      <Text style={[styles.sectionTitle, styles.sectionSpacing]}>
        Verified . Trained . Top - rated
      </Text>
      <View style={styles.badgesContainer}>
        {/* Horizontal line with fade */}
        <LinearGradient
          colors={[
            'transparent',
            Colors.primary,
            Colors.primary,
            'transparent',
          ]}
          locations={[0, 0.35, 0.65, 1]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.badgeCrossH}
        />
        {/* Vertical line with fade */}
        <LinearGradient
          colors={[
            'transparent',
            Colors.primary,
            Colors.primary,
            'transparent',
          ]}
          locations={[0, 0.35, 0.65, 1]}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          style={styles.badgeCrossV}
        />
        {/* Center diamond */}
        <View style={styles.badgeDiamond} />
        {/* 2x2 Grid */}
        <View style={styles.badgesGrid}>
          <View style={styles.badgeItem}>
            <Image
              source={Images.kyc}
              style={styles.badgeIcon}
              resizeMode="contain"
            />
            <Text style={styles.badgeText}>Digital KYC{'\n'}Completed</Text>
          </View>
          <View style={styles.badgeItem}>
            <Image
              source={Images.bgcheck}
              style={styles.badgeIcon}
              resizeMode="contain"
            />
            <Text style={styles.badgeText}>Thorough{'\n'}Background check</Text>
          </View>
          <View style={styles.badgeItem}>
            <Image
              source={Images.profesiionaltraining}
              style={styles.badgeIcon}
              resizeMode="contain"
            />
            <Text style={styles.badgeText}>
              3-day proffessional{'\n'}training
            </Text>
          </View>
          <View style={styles.badgeItem}>
            <Image
              source={Images.toprated}
              style={styles.badgeIcon}
              resizeMode="contain"
            />
            <Text style={styles.badgeText}>Top Rated{'\n'}Experts</Text>
          </View>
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
  badgesContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(1),
  },
  badgeCrossH: {
    position: 'absolute',
    width: '80%',
    height: 1.5,
    top: '50%',
    alignSelf: 'center',
    zIndex: 1,
  },
  badgeCrossV: {
    position: 'absolute',
    width: 1.5,
    height: '80%',
    left: '50%',
    alignSelf: 'center',
    zIndex: 1,
  },
  badgeDiamond: {
    position: 'absolute',
    width: wp(4),
    height: wp(4),
    backgroundColor: Colors.primary,
    transform: [{rotate: '45deg'}],
    alignSelf: 'center',
    top: '50%',
    marginTop: -wp(2),
    zIndex: 2,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  badgeItem: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: hp(2.5),
  },
  badgeIcon: {
    width: wp(10),
    height: wp(10),
    marginBottom: hp(0.8),
  },
  badgeText: {
    fontSize: fp(11),
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: fp(15),
  },
});

export default VerifiedBadges;
