import React from 'react';
import {View, StyleSheet, Image} from 'react-native';
import {wp, hp} from '../../../../constants/responsive';
import Images from '../../../../assets/images';

const Footer = () => {
  return (
    <View style={styles.footerSection}>
      <Image
        source={Images.india}
        style={styles.footerImage}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  footerSection: {
    marginTop: hp(1),
    marginBottom: hp(2),
    alignItems: 'flex-start',
  },
  footerImage: {
    width: wp(80),
    height: hp(25),
  },
});

export default Footer;
